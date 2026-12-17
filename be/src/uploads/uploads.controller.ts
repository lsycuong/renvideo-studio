// BE/src/uploads/uploads.controller.ts
import {
  Controller,
  Post,
  Body,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname, join, resolve } from 'path';
import { diskStorage } from 'multer';
import { existsSync, mkdirSync, unlinkSync } from 'fs';
import { Express } from 'express';
import { GetCurrentUserId } from 'src/common/decorators/get-current-user.decorator';

@Controller('uploads')
export class UploadsController {
  private readonly baseUploadPath = resolve(
    __dirname,
    '..',
    '..',
    'public',
    'uploads',
  );

  constructor() {
    // [UPDATE] Thêm folder 'audio' vào danh sách tạo tự động
    const folders = [
      join(this.baseUploadPath, 'images'),
      join(this.baseUploadPath, 'videos'),
      join(this.baseUploadPath, 'audio'),
    ];
    folders.forEach((folder) => {
      if (!existsSync(folder)) {
        mkdirSync(folder, { recursive: true });
      }
    });
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
      fileFilter: (req, file, cb) => {
        // Regex check
        const isImage = file.mimetype.match(/\/(jpg|jpeg|png|webp)$/);
        const isVideo = file.mimetype.match(/\/(mp4|mov|avi|quicktime|webm)$/);
        const isAudio = file.mimetype.match(
          /\/(mpeg|mp3|wav|x-wav|aac|mp4|x-m4a|webm|ogg)$/,
        );

        // Kiểm tra mimetype bắt đầu bằng audio/ để chắc chắn hơn
        const isAudioType = file.mimetype.startsWith('audio/');

        if (!isImage && !isVideo && !(isAudio || isAudioType)) {
          return cb(
            new BadRequestException(
              'Chỉ chấp nhận file: Ảnh (jpg, png...), Video (mp4, mov...) hoặc Audio (mp3, wav, aac...)',
            ),
            false,
          );
        }
        cb(null, true);
      },
      storage: diskStorage({
        destination: (req, file, cb) => {
          // [UPDATE] Logic chọn thư mục lưu trữ
          let subFolder = 'images';
          if (file.mimetype.startsWith('video')) {
            subFolder = 'videos';
          } else if (file.mimetype.startsWith('audio')) {
            subFolder = 'audio';
          }

          const uploadPath = join(
            __dirname,
            '..',
            '..',
            'public',
            'uploads',
            subFolder,
          );

          if (!existsSync(uploadPath)) {
            mkdirSync(uploadPath, { recursive: true });
          }
          cb(null, uploadPath);
        },
        filename: (_req, file, cb) => {
          const randomName = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          const ext = extname(file.originalname);
          cb(null, `${randomName}${ext}`);
        },
      }),
    }),
  )
  async uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('File không hợp lệ hoặc quá lớn');
    }

    // [UPDATE] Xác định loại file để trả về response
    let type = 'image';
    let subFolder = 'images';

    if (file.mimetype.startsWith('video')) {
      type = 'video';
      subFolder = 'videos';
    } else if (file.mimetype.startsWith('audio')) {
      type = 'audio';
      subFolder = 'audio';
    }

    const fileUrl = `/public/uploads/${subFolder}/${file.filename}`;

    return {
      success: true,
      message: 'Tải lên thành công',
      url: fileUrl,
      type: type, // image | video | audio
      mimetype: file.mimetype,
    };
  }

  @Post('delete-file')
  deleteFile(
    @Body('filePath') filePath: string,
    @GetCurrentUserId() userId: number,
  ) {
    if (!userId) throw new ForbiddenException('Yêu cầu đăng nhập');
    if (!filePath) throw new BadRequestException('filePath is required');

    const normalizedPath = filePath.replace(/^\/public\/uploads\//, '');
    const fullPath = resolve(this.baseUploadPath, normalizedPath);

    if (!fullPath.startsWith(this.baseUploadPath)) {
      throw new ForbiddenException('Không có quyền truy cập đường dẫn này');
    }

    try {
      if (existsSync(fullPath)) {
        unlinkSync(fullPath);
        return { success: true, message: 'Xóa file thành công' };
      } else {
        return { success: false, message: 'Không tìm thấy file trên server' };
      }
    } catch (err) {
      console.error('Xóa file thất bại:', err);
      return { success: false, message: 'Lỗi khi xóa file' };
    }
  }
}
