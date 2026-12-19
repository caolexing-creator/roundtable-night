# 网页版所用的开源代码

对局棋盘使用 Three.js 0.180.0，在本地渲染项目自己的模型。浏览器所需模块已随网站提供。用 three@0.180.0 和 esbuild@0.28.2 执行 `node web/tools/three.cjs` 即可重建。见 [Three.js MIT 许可](licenses/Three-LICENSE.txt)。

网页本地提供 [OGL 1.0.11](https://github.com/oframe/ogl) 的 Renderer、Geometry、Mesh 和 Program 及其依赖，遵循 [Unlicense](https://github.com/oframe/ogl#unlicense)。发布文件是 `public/vendor/ogl.min.js`。本文保留完整许可声明。

需要重建时，在临时目录安装 `ogl@1.0.11` 与 `esbuild@0.28.2`。新建 `gallery.mjs`，导出四个类，然后执行打包命令。日常启动不需要 npm 或任何外部站点。

```js
export {Renderer, Geometry, Mesh, Program} from 'ogl'
```

```sh
./node_modules/.bin/esbuild gallery.mjs --bundle --format=esm --minify --target=es2020 '--banner:js=/* OGL 1.0.11 · https://github.com/oframe/ogl · Unlicense · see web/THIRD_PARTY.md */' --outfile=ogl.min.js
```

npm 源包完整性为 `sha512-kUpC154AFfxi16pmZUK4jk3J+8zxwTWGPo03EoYA8QPbzikHoaC82n6pNTbd+oEaJonaE8aPWBlX7ad9zrqLsA==`。

## Unlicense

This is free and unencumbered software released into the public domain.

Anyone is free to copy, modify, publish, use, compile, sell, or
distribute this software, either in source code form or as a compiled
binary, for any purpose, commercial or non-commercial, and by any
means.

In jurisdictions that recognize copyright laws, the author or authors
of this software dedicate any and all copyright interest in the
software to the public domain. We make this dedication for the benefit
of the public at large and to the detriment of our heirs and
successors. We intend this dedication to be an overt act of
relinquishment in perpetuity of all present and future rights to this
software under copyright law.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
IN NO EVENT SHALL THE AUTHORS BE LIABLE FOR ANY CLAIM, DAMAGES OR
OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
OTHER DEALINGS IN THE SOFTWARE.

For more information, please refer to <https://unlicense.org>

## 圆桌密令的字形与图标

- [Pixelarticons 2.4.2](https://github.com/halfmage/pixelarticons) 由 Gerrit Halfmann 创作，遵循 [MIT 许可](licenses/Pixelarticons-LICENSE.txt)。选用路径以本地 `vendor/icons.js` 提供，按操作语义重新命名。
- [Jersey 10](https://github.com/scfried/soft-type-jersey) 由 The Soft Type Project Authors 创作，遵循 [SIL OFL 1.1](licenses/Jersey-LICENSE.txt)。数字使用 @fontsource/jersey-10 5.3.1 的 Latin WOFF2 版本。
- [Noto Serif SC](https://github.com/google/fonts/tree/main/ofl/notoserifsc) 遵循 [SIL OFL 1.1](licenses/NotoSerifSC-OFL.txt)。游戏内标题使用 820 字重，裁剪为界面字集并更名 Table Hall Serif。

字形、图标、画面均随本地版本提供。游戏运行期间无需从外部字体或素材服务下载文件。
