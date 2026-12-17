"use client";
interface ButtonHeroProps {
  text: string;
  be_icon?: React.ReactNode;
  fe_icon?: React.ReactNode;
}

const ButtonHero = ({ text, fe_icon, be_icon }: ButtonHeroProps) => {
  return (
    <div className="relative group inline-block">
      <button className="button relative px-[30px] md:px-[45px] py-[20px] md:py-[25px] text-[18px] font-bold text-white border-none rounded-2xl cursor-pointer overflow-hidden bg-transparent z-10 active:scale-95 transition-transform duration-200">
        {/* 1. Lớp Bong bóng (Background Layer): Luôn chạy ở layer dưới cùng (z-0) */}
        <div className="absolute inset-0 z-0">
          <div className="bubble bubble-1 bg-[#ff007f] -top-[20%] -left-[10%]" />
          <div className="bubble bubble-2 bg-[#ff6a00] top-0 left-[10%]" />
          <div className="bubble bubble-3 bg-[#ffcc00] top-[20%] left-[50%]" />
          <div className="bubble bubble-4 bg-[#00fff0] -top-[20%] left-[70%]" />
          <div className="bubble bubble-5 bg-[#9d00ff] top-[30%] -left-[10%]" />
          <div className="bubble bubble-6 bg-[#ff007f] -top-[10%] left-[30%]" />
          <div className="bubble bubble-7 bg-[#ff6a00] top-[40%] left-[60%]" />
        </div>

        <div className="absolute inset-[2px] bg-black rounded-2xl z-20 transition-all duration-500 ease-in-out opacity-100 scale-100 group-hover:opacity-0 group-hover:scale-95" />

        <span className="relative z-30 flex flex-row text-lg md:text-xl items-center justify-center gap-2">
          {fe_icon && <span className="flex-shrink-0 ">{fe_icon}</span>}
          <span className="truncate">{text}</span>{" "}
          {be_icon && <span className="flex-shrink-0 ">{be_icon}</span>}
        </span>
      </button>

      {/* CSS Animation cho bong bóng - Giữ nguyên */}
      <style jsx>{`
        .bubble {
          position: absolute;
          width: 150px;
          height: 150px;
          border-radius: 50%;
          filter: blur(10px);
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        .bubble-1 {
          animation: moveUpRight 6s infinite;
        }
        .bubble-2 {
          animation: moveDownLeft 5s infinite;
          animation-delay: 1s;
        }
        .bubble-3 {
          animation: moveRight 4s infinite;
          animation-delay: 2s;
        }
        .bubble-4 {
          animation: moveUpLeft 7s infinite;
          animation-delay: 3s;
        }
        .bubble-5 {
          animation: moveDownRight 3s infinite;
          animation-delay: 4s;
        }
        .bubble-6 {
          animation: moveLeft 8s infinite;
          animation-delay: 0.5s;
        }
        .bubble-7 {
          animation: moveUp 6s infinite;
          animation-delay: 1.5s;
        }

        @keyframes moveUpRight {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(100%, -100%);
          }
          50% {
            transform: translate(-50%, 50%);
          }
          75% {
            transform: translate(50%, -50%);
          }
        }
        @keyframes moveDownLeft {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(-100%, 100%);
          }
          50% {
            transform: translate(50%, -50%);
          }
          75% {
            transform: translate(-50%, 50%);
          }
        }
        @keyframes moveRight {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(100%, 0);
          }
          50% {
            transform: translate(-100%, 50%);
          }
          75% {
            transform: translate(50%, -50%);
          }
        }
        @keyframes moveUpLeft {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(-100%, -100%);
          }
          50% {
            transform: translate(50%, 50%);
          }
          75% {
            transform: translate(-50%, -50%);
          }
        }
        @keyframes moveDownRight {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(100%, 100%);
          }
          50% {
            transform: translate(100%, 100%);
          }
          75% {
            transform: translate(50%, 50%);
          }
        }
        @keyframes moveLeft {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(-100%, 0);
          }
          50% {
            transform: translate(100%, -50%);
          }
          75% {
            transform: translate(-50%, 50%);
          }
        }
        @keyframes moveUp {
          0%,
          100% {
            transform: translate(0, 0);
          }
          25% {
            transform: translate(0, -100%);
          }
          50% {
            transform: translate(50%, 50%);
          }
          75% {
            transform: translate(-50%, -50%);
          }
        }
      `}</style>
    </div>
  );
};

export default ButtonHero;
