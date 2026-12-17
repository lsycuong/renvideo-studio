import { useTranslations } from "next-intl";
import { FEATURE_CONFIGS } from "@/constants/features";

export function useFeatures() {
  const t = useTranslations("studio");

  const getTranslatedConfigs = () => {
    return Object.keys(FEATURE_CONFIGS).reduce((acc, key) => {
      const base = FEATURE_CONFIGS[key];
      acc[key] = {
        ...base,
        name: t(`features.${base.id}.name`),
        title: t(`features.${base.id}.title`),
        description: t(`features.${base.id}.desc`),
        categoryName: t(`categories.${base.category}`),
      };
      return acc;
    }, {} as any);
  };

  return {
    allFeatures: getTranslatedConfigs(),
    getFeature: (id: string) => {
      const base = FEATURE_CONFIGS[id] || FEATURE_CONFIGS["text2vid"];
      return {
        ...base,
        name: t(`features.${base.id}.name`),
        title: t(`features.${base.id}.title`),
        description: t(`features.${base.id}.desc`),
        categoryName: t(`categories.${base.category}`),
      };
    },
  };
}
