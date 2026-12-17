import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  const namespaces = ["common", "header", "menu", "billing", "AI", "auth"];

  const messagesArray = await Promise.all(
    namespaces.map(async (namespace) => {
      try {
        const module = await import(`./messages/${locale}/${namespace}.json`);
        return { [namespace]: module.default };
      } catch (error) {
        console.warn(
          `[i18n] Missing or invalid file: ${locale}/${namespace}.json`,
        );
        return { [namespace]: {} };
      }
    }),
  );

  const messages = Object.assign({}, ...messagesArray);

  return {
    locale,
    messages,
  };
});
