import dark from "./themes/loading-dev-dark-color-theme.json";
import light from "./themes/loading-dev-light-color-theme.json";

function foreground(theme: typeof light, scope: string) {
  const rule = theme.tokenColors.find((token) => token.scope?.includes(scope));
  if (!rule?.settings.foreground) {
    throw new Error(`Missing color for ${scope} in ${theme.name}`);
  }
  return rule.settings.foreground;
}

function color(scope: string) {
  return `light-dark(${foreground(light, scope)}, ${foreground(dark, scope)})`;
}

export const colors = {
  keyword: color("keyword"),
  name: color("variable"),
  number: color("constant.numeric"),
  plain: color("punctuation"),
  string: color("string"),
  tag: color("entity.name.tag"),
};

export type Palette = typeof colors;
