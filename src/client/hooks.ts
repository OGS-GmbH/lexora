"use client";

import { useContext } from "react";
import { translate } from "../shared/translate.js";
import type { Scopes, TranslateFnArgs, Translation } from "../shared/types.js";
import { LexoraContext, LexoraLangContext } from "./context.js";
import type { LexoraLangContextValue, UseTranslationReturn } from "./types.js";

/**
 * React hook for accessing the Lexora language context.
 * @returns An object of type {@link LexoraLangContextValue} containing all available languages as well as the current language.
 *
 * @since 2.0.0
 * @author Simon Kovtyk
 * @category Client-side
 */
function useLang(): LexoraLangContextValue {
  return useContext(LexoraLangContext)!;
}

/**
 * React hook for accessing the ISO-Code of the current Language.
 * @returns the ISO-Code for the Current-Language
 *
 * @since 2.4.0
 * @author Ian Wenneckers
 * @category Client-side
 */
function useLocale() {
  return useLang().current.code;
}

/**
 * React hook for translating a token.
 * @returns An object of type {@link UseTranslationReturn}.
 *
 * @since 1.0.0
 * @author Simon Kovtyk
 * @category Client-side
 */
function useTranslation<TScopes extends Scopes = Scopes>(): UseTranslationReturn<TScopes> {
  const { translations, scopes } = useContext(LexoraContext)!;

  return {
    scopes,
    translations,
    translate: ({ token, scope }: TranslateFnArgs): Translation =>
      translate({
        token,
        scope,
        translations
      })
  };
}

export { useTranslation, useLang, useLocale };
