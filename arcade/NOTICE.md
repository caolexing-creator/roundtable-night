# 美术与依赖

原始赤狐、雄狮、其他名片角色和大厅世界来自《圆桌密令》网页发布版本 `c839f6c`。角色关节、发条、服装机关、山路、载具、灯光和表演在此分支单独实现。两张玩法图由对应的 Three.js 场景渲染。音效由 Web Audio 合成机械声、汽笛、铃铛和碰撞声。

| 依赖 | 用途 | 许可 |
| --- | --- | --- |
| Three.js 0.180.0 | 3D 场景与骨骼 | [MIT](assets/Three-LICENSE.txt) |
| qrcode 1.5.4 | 邀请二维码 | [MIT](assets/QR-LICENSE.txt) |
| ws 8.23.4 | 局域网 WebSocket | [MIT](assets/ws-LICENSE.txt) |
| Jersey 10 | 原大厅同款数字 | [SIL OFL 1.1](assets/Jersey-LICENSE.txt) |
| Noto Serif CJK SC Bold | 中文标题，界面字子集更名 Arcade Serif | [SIL OFL 1.1](assets/NotoSerifSC-OFL.txt) |

构建脚本在输出的 `notice.txt` 和离线 HTML 中保留运行库许可。构建与测试工具使用 package-lock.json 固定版本。项目仓库中的自有角色和场景仍归原权利人所有。体验研究中引用的外部游戏、商标和演示资料没有打包进游戏。
