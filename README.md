# 灵动头像 2.3 · SillyTavern

适用于本机运行的酒馆和北京地域百炼。仓库包含前端扩展与 Node 服务端插件。仅安装前端可使用免费呼吸、轻摆、浮动，不能转发百炼请求。无需额外启动配对助手。

## 2.3 更新

从 2.2 更新只需前端。酒馆扩展页安装的版本直接检查更新，关闭其他旧版标签页后刷新。通过 Termux 复制安装的版本可执行：

```bash
cd ~/SakuAvatar && git pull --ff-only && cp ui.js manifest.json ~/SillyTavern/public/scripts/extensions/third-party/SakuAvatar/
```

- 循环动图从每个采样区间中点解码，检测到空黑帧会再次取样，持续失败时借用附近正常帧。仅处理本机显示，不改动原 MP4。
- 扩展程序 → 灵动头像 → AI 动态与本机缓存 → 这张头像的缓存。按头像选择版本，支持预览、使用、导出或单独删除。新生成或导入视频时自动归档原版本，切换不调用百炼。
- 旧版当前视频会保留，已覆盖的旧片需要从之前导出的 MP4 重新导入。归档日期表示进入历史列表的时间。缓存只在本机当前浏览器站点，清除站点数据会丢失，请及时导出。启用新版数据库后请勿降级到旧前端。

## 从 2.1 或更早版本升级

本地周期只影响呼吸轻摆。视频生成时长在模型下方设置，2.2 Flash 固定 5 秒，2.6 Flash 支持 2～15 秒。旧视频不变。此次前后端都需要更新，运行后重启酒馆。按原安装方式二选一。

```bash
# Termux 克隆安装
cd ~/SakuAvatar && git pull --ff-only && bash install.sh ~/SillyTavern
# 或酒馆扩展页安装，先在扩展管理更新，然后运行
bash ~/SillyTavern/public/scripts/extensions/third-party/saku_dynamic-profile-picture/install.sh ~/SillyTavern
```

- 保留原头像元素和主题遮罩。MP4 在手机上转换为循环 WebP，长边最多 480 像素，每次刷新后首次显示会等待转换。原视频保留用于导出，超长导入视频只播放前 15 秒。
- 展开 AI 动态与本机缓存 → 相册选图。默认使用完整原比例，可改为竖图、方图、横图。放大后用手指拖动定位，发送范围以预览为准。生成结果的最终分辨率和构图由模型决定。
- 相册图只用于本次头像的生成，不替换角色卡原图。切换头像或刷新会重置选图。若主题通过额外元素绘制头像，请按实际主题检查显示。

## 手机快速安装

先停用旧版脚本，停止酒馆。安装将开启所有服务端插件，请先检查 plugins 目录。酒馆在 ~/SillyTavern 时，直接在 Termux 执行以下命令即可同时安装前后端，无需再点「安装扩展程序」。

```bash
git clone https://github.com/chuannai-kawana/saku_dynamic-profile-picture.git ~/SakuAvatar &&
bash ~/SakuAvatar/install.sh ~/SillyTavern
```

如果已通过酒馆扩展页安装到默认全局目录，只执行以下命令安装服务端。

```bash
bash ~/SillyTavern/public/scripts/extensions/third-party/saku_dynamic-profile-picture/install.sh ~/SillyTavern
```

重启酒馆，在扩展程序 → 灵动头像 · 2.3 中配置。不要同时安装两份前端。

## 其他安装方式

先停用旧版灵动头像脚本，保留站点数据。以下命令假设酒馆位置为 ~/SillyTavern，其他位置请替换。建议先停止酒馆。运行前检查 plugins 内的其他插件，开启 enableServerPlugins 会加载其中全部插件，具有酒馆进程的文件权限。

若用 Git 离线包，下载 SakuAvatar.bundle 到安卓 Download 目录。Termux 尚无共享存储权限时先运行 termux-setup-storage 并允许。执行

```bash
git clone ~/storage/downloads/SakuAvatar.bundle ~/SakuAvatar
bash ~/SakuAvatar/install.sh ~/SillyTavern
```

若已有 Git 远程仓库，改用 git clone 仓库地址 ~/SakuAvatar，再执行同一安装命令。若使用源码压缩包，在解压后的仓库根目录执行 bash install.sh ~/SillyTavern。以上安装方式任选一种。另可先在酒馆界面安装前端仓库，再从其目录运行 install.sh。无需两次安装前端。

安装器在变更配置前备份 config.yaml，开启 enableServerPlugins，复制 plugins/saku-avatar.mjs 与 public/scripts/extensions/third-party/SakuAvatar 下的界面文件。重启酒馆，刷新网页，进入扩展程序 → 灵动头像 · 2.2。若看到 HTTP 404，检查酒馆启动日志和插件路径。需要支持 fetch、ESM 的现代 Node 和新版浏览器。用 node test.mjs 可离线测试服务端逻辑。

## 使用

1. 在原浏览器和原酒馆站点打开原角色。展开 AI 动态与本机缓存。选酒馆服务端 · 工作空间，填北京 DashScope 地址 https://ws-你的空间ID.cn-beijing.maas.aliyuncs.com/api/v1 。也可选默认北京地址。只支持百炼北京官方域名。
2. 输入密钥，可点保存密钥。保存后按酒馆目录、用户及地址隔离，放在酒馆主机 ~/.saku-avatar/ 的私有明文文件中，非加密保险箱。保存成功后清除旧版浏览器保存的密钥。切换地址前可用忘记密钥删除该地址的记录。仅用于可信本机，勿将酒馆开放到公网。其他同站脚本仍可能发起计费请求。
3. 若有旧任务，选原对象点继续查询。查询和下载不提交新生成；云端过期或失败无法恢复。清除任务记录仅删除该对象本地记录，不取消云端任务。删除本地视频另有按钮。
4. 点击加载模型，在已适配的万相 2.2 / 2.6 Flash 中选用，生成时确认后会把发送预览中的图片及提示词发给百炼，按平台实际价格计费。生成静音视频，自动保存至当前浏览器 IndexedDB，可导出。成片自动下载仅允许阿里云域名，失败时可点链接另存后导入 MP4。不要公开带签名的视频链接。
5. 使用 Git 远程仓库时在源码目录 git pull --ff-only 后重新运行安装脚本并重启。离线 bundle 无在线更新源。卸载时先忘记密钥，再移走上述插件和界面目录并重启。若还有其他服务端插件，请勿直接关闭全局开关。

## 测试边界

离线测试模拟百炼响应，不包含真实计费生成、实际手机主题或完整酒馆集成验证。
