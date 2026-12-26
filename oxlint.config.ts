import landmines from "@interfere/landmines/configs/recommended.json" with {
  type: "json",
};
import codeRecommended from "outtrue/configs/all.json" with { type: "json" };
import { defineConfig, type OxlintConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";
import vitest from "ultracite/oxlint/vitest";

const restrictedImports = {
  paths: [
    {
      allowTypeImports: true,
      importNames: ["default", "memo", "useMemo", "useCallback"],
      message:
        "Use named React imports without memo/useMemo/useCallback; React Compiler handles memoization.",
      name: "react",
    },
    ...["clsx", "tailwind-merge"].map((name) => ({
      message: "Merge classes with cn from @/lib/utils.",
      name,
    })),
  ],
  patterns: [
    {
      group: ["@radix-ui/*", "!@radix-ui/react-icons", "radix-ui"],
      message: "Use @base-ui/react for interactive primitives.",
    },
    {
      group: ["framer-motion", "framer-motion/**"],
      message:
        "Use motion/react in client components or motion/react-client in server components.",
    },
  ],
};

const UNSTYLED_PRIMITIVES = [
  "DialogBackdrop",
  "DialogPopup",
  "DropdownMenuTrigger",
  "PopoverTrigger",
  "ScrollArea.Root",
  "ScrollArea.Viewport",
  "UnstyledButton",
];

const webAlias = { "@/": "src/" };

export default defineConfig({
  extends: [
    core,
    react,
    vitest,
    landmines as OxlintConfig,
    codeRecommended as OxlintConfig,
  ],
  jsPlugins: [{ name: "outtrue", specifier: "outtrue" }],
  ignorePatterns: [...(core.ignorePatterns ?? [])],
  settings: { outtrue: { primitives: "src/components/ui" } },
  overrides: [
    {
      files: [
        "tests/browser.mjs",
        "tests/browser/frameworks.mjs",
        "tests/browser/grids.mjs",
        "tests/browser/mount.mjs",
        "tests/browser/pixels.mjs",
      ],
      rules: { "landmines/no-cold-start-in-test": "off" },
    },
    {
      files: [
        "src/**",
        "tests/**",
        "examples/**",
        "*.ts",
        "*.mts",
        "*.js",
        "*.mjs",
      ],
      rules: {
        "outtrue/classname-passthrough": "off",
        "outtrue/closed-variants": "off",
        "outtrue/complete-composition": "off",
        "outtrue/icon-button-label": "off",
        "outtrue/index-in-sync": "off",
        "outtrue/known-tokens": "off",
        "outtrue/layout-only-classname": "off",
        "outtrue/no-boolean-variants": "off",
        "outtrue/no-cross-surface-imports": "off",
        "outtrue/no-deprecated": "off",
        "outtrue/no-duplicate-primitives": "off",
        "outtrue/no-important": "off",
        "outtrue/no-inline-style": "off",
        "outtrue/no-raw-values": "off",
        "outtrue/no-reach-in-selectors": "off",
        "outtrue/no-rebuilt-primitives": "off",
        "outtrue/no-template-classname": "off",
        "outtrue/no-theme-overrides": "off",
        "outtrue/one-way-imports": "off",
        "outtrue/prefer-shorthand": "off",
        "outtrue/primitive-naming": "off",
        "outtrue/semantic-tokens-only": "off",
        "outtrue/wrapped-libraries": "off",
      },
    },
    {
      files: [
        "apps/web/src/components/ui/button.tsx",
        "apps/web/src/components/ui/icon-button.tsx",
        "apps/web/src/components/ui/unstyled-button.tsx",
      ],
      rules: { "react/button-has-type": "off" },
    },
    {
      files: ["apps/web/src/components/spinner-detail/copy-page-button.tsx"],
      rules: { "jsx-a11y/control-has-associated-label": "off" },
    },
    {
      files: ["apps/web/postcss.config.js"],
      rules: { "unicorn/prefer-module": "off" },
    },
    {
      files: [
        "apps/web/**/*.{js,jsx,ts,tsx,mjs,mts}",
        "examples/consumer/**/*.{js,jsx,ts,tsx,mjs,mts}",
      ],
      plugins: ["nextjs"],
      rules: next.rules,
    },
    {
      files: ["**/*.{test,spec}.{ts,tsx,js,jsx}"],
      plugins: ["vitest"],
      rules: {
        "no-script-url": "off",
        "vitest/max-expects": "off",
        "vitest/padding-around-test-blocks": "off",
        "vitest/prefer-called-once": "off",
        "vitest/prefer-called-with": "off",
        "vitest/prefer-describe-function-title": "off",
        "vitest/prefer-each": "off",
        "vitest/prefer-expect-resolves": "off",
        "vitest/prefer-import-in-mock": "off",
        "vitest/prefer-mock-promise-shorthand": "off",
        "vitest/prefer-mock-return-shorthand": "off",
        "vitest/prefer-strict-equal": "off",
        "vitest/prefer-to-be-falsy": "off",
        "vitest/prefer-to-be-truthy": "off",
        "vitest/require-mock-type-parameters": "off",
        "vitest/require-to-throw-message": "off",
        "vitest/require-top-level-describe": "off",
        "vitest/valid-expect": [
          "error",
          {
            maxArgs: 2,
          },
        ],
      },
    },
    {
      files: ["**/page.{ts,tsx}", "**/layout.{ts,tsx}", "next.config.*"],
      rules: {
        "require-await": "off",
      },
    },
    {
      files: ["apps/web/src/components/ui/**/*.{ts,tsx}"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            paths: [
              {
                allowTypeImports: true,
                importNames: ["default", "memo", "useMemo", "useCallback"],
                message:
                  "Use named React imports without memo/useMemo/useCallback; React Compiler handles memoization.",
                name: "react",
              },
              ...restrictedImports.paths.slice(1),
            ],
            patterns: [
              {
                group: ["@radix-ui/*", "!@radix-ui/react-icons", "radix-ui"],
                message: "Use @base-ui/react for interactive primitives.",
              },
              {
                group: ["framer-motion", "framer-motion/**"],
                message:
                  "Use motion/react in client components or motion/react-client in server components.",
              },
              {
                message:
                  "Shared UI primitives must not depend on pages. Pass data and callbacks through props.",
                regex: "^(?:@/|(?:\\.\\./)+)app(?:/|$)",
              },
            ],
          },
        ],
      },
    },
  ],
  rules: {
    "outtrue/classname-passthrough": "error",
    "outtrue/closed-variants": "error",
    "outtrue/complete-composition": ["error", { alias: webAlias }],
    "outtrue/icon-button-label": [
      "error",
      { components: ["Button", "IconButton"] },
    ],
    "outtrue/index-in-sync": ["error", { index: "src/components/ui/INDEX.md" }],
    "outtrue/known-tokens": ["error", { theme: ["src/styles/globals.css"] }],
    "outtrue/layout-only-classname": [
      "error",
      {
        alias: webAlias,
        allow: [
          "^(?:inline-)?flex$",
          "^flex-(?:row|col)",
          "^gap-",
          "^items-",
          "^justify-",
          "^-?translate-",
          "^scroll-m",
          "^pointer-events-",
          "^text-(?:pretty|balance)$",
        ],
        allowFor: {
          ...Object.fromEntries(
            UNSTYLED_PRIMITIVES.map((name) => [name, ["."]])
          ),
          Kbd: ["^p[xytrbl]?-"],
          Text: ["^leading-"],
        },
      },
    ],
    "outtrue/no-boolean-variants": "error",
    "outtrue/no-cross-surface-imports": [
      "error",
      {
        alias: webAlias,
        shared: ["code", "search"],
        surfaces: ["src/components"],
      },
    ],
    "outtrue/no-deprecated": "error",
    "outtrue/no-duplicate-primitives": "error",
    "outtrue/no-important": "error",
    "outtrue/no-inline-style": "error",
    "outtrue/no-raw-values": "error",
    "outtrue/no-reach-in-selectors": ["error", { alias: webAlias }],
    "outtrue/no-rebuilt-primitives": "error",
    "outtrue/no-template-classname": "error",
    "outtrue/no-theme-overrides": "error",
    "outtrue/one-way-imports": [
      "error",
      {
        alias: webAlias,
        layers: ["src/components/ui", "src/components", "src/app"],
      },
    ],
    "outtrue/prefer-shorthand": "error",
    "outtrue/primitive-naming": "error",
    "outtrue/semantic-tokens-only": "error",
    "outtrue/wrapped-libraries": ["error", { libraries: ["@base-ui/react"] }],
    complexity: ["error", { max: 20, variant: "modified" }],
    eqeqeq: ["error", "always", { null: "ignore" }],
    "func-style": "off",
    "import/consistent-type-specifier-style": "off",
    "import/first": "error",
    "import/newline-after-import": "off",
    "import/no-named-as-default": "off",
    "jsx-a11y/control-has-associated-label": ["error", { depth: 5 }],
    "jsx-a11y/prefer-tag-over-role": "off",

    "no-await-in-loop": "off",
    "no-eq-null": "off",

    "no-plusplus": "off",
    "no-promise-executor-return": "error",
    "no-restricted-imports": ["error", restrictedImports],
    "no-return-assign": "error",
    "no-unused-vars": ["error", { ignoreRestSiblings: true }],
    "no-use-before-define": [
      "error",
      { classes: false, functions: false, variables: false },
    ],
    "prefer-destructuring": "off",
    "prefer-named-capture-group": "off",
    "promise/always-return": ["error", { ignoreLastCallback: true }],
    "promise/avoid-new": "off",
    "promise/catch-or-return": "error",
    "promise/param-names": "off",
    "promise/prefer-await-to-callbacks": "off",
    "promise/prefer-await-to-then": "off",

    "react/capitalized-calls": "error",
    "react/error-boundaries": "error",
    "react/exhaustive-effect-dependencies": "off",
    "react/function-component-definition": "off",
    "react/globals": "error",
    "react/hook-use-state": "off",
    "react/hooks": "off",
    "react/immutability": "error",
    "react/incompatible-library": "error",
    "react/invariant": "off",
    "react/jsx-curly-brace-presence": "off",
    "react/jsx-handler-names": "off",

    "react/jsx-no-constructed-context-values": "off",
    "react/jsx-no-target-blank": ["error", { allowReferrer: true }],
    "react/jsx-pascal-case": ["error", { allowAllCaps: true }],
    "react/memo-dependencies": "off",
    "react/no-clone-element": "off",
    "react/no-object-type-as-default-prop": "off",
    "react/no-react-children": "off",
    "react/no-unescaped-entities": "off",
    "react/no-unstable-nested-components": ["error", { allowAsProps: true }],
    "react/preserve-manual-memoization": "off",
    "react/purity": "error",
    "react/refs": "error",
    "react/rule-suppression": "off",
    "react/set-state-in-effect": "error",
    "react/set-state-in-render": "error",
    "react/static-components": "error",
    "react/syntax": "off",
    "react/todo": "off",
    "react/unsupported-syntax": "error",
    "react/use-memo": "off",
    "require-unicode-regexp": "off",

    "sort-keys": "off",
    "typescript/array-type": "off",
    "typescript/consistent-type-imports": [
      "error",
      { disallowTypeAnnotations: false },
    ],
    "unicorn/catch-error-name": "off",
    "unicorn/consistent-existence-index-check": "off",
    "unicorn/consistent-function-scoping": "off",
    "unicorn/import-style": "off",
    "unicorn/no-array-for-each": "off",
    "unicorn/no-array-sort": "off",
    "unicorn/no-await-expression-member": "off",
    "unicorn/no-new-array": "off",
    "unicorn/no-object-as-default-parameter": "off",
    "unicorn/no-useless-undefined": "off",
    "unicorn/numeric-separators-style": "off",
    "unicorn/prefer-add-event-listener": "off",
    "unicorn/prefer-export-from": "off",
    "unicorn/prefer-number-coercion": "off",
    "unicorn/prefer-query-selector": "off",
    "unicorn/prefer-spread": "off",
    "unicorn/prefer-string-replace-all": "off",
    "unicorn/prefer-type-error": "off",
    "unicorn/switch-case-braces": "off",
    "unicorn/text-encoding-identifier-case": "off",
  },
});
