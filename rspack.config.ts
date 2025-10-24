import { defineConfig } from "@rspack/cli";
import { rspack } from "@rspack/core";

// Target browsers, see: https://github.com/browserslist/browserslist
const targets = ["last 2 versions", "> 0.2%",  "not dead",  "Firefox ESR"];

export default defineConfig({
  entry: {
    index: "./src/index.ts"
  },
  resolve: {
    extensions: ["...", ".ts"]
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: [
          {
            loader: "builtin:swc-loader",
            options: {
              "jsc": {
                "parser": {
                  "syntax": "typescript",
                  "decorators": true,
                },
                "transform": {
                  "decoratorVersion": "2022-03",
                },
                "target": "es2021",
                "loose": false,
                "minify": {
                  "compress": false,
                  "mangle": false
                }
              },
              "module": {
                "type": "es6"
              },
              "minify": false,
              "isModule": true 
            }
          }
        ]
      }
    ]
  },
  output: {
    path: import.meta.dirname + '/dist-rspack',
  },
  optimization: {
    minimizer: []
  },
});
