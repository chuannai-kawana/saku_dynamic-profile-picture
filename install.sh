#!/usr/bin/env bash
set -eu
src="$(cd "$(dirname "$0")" && pwd)"
cd "${1:-$HOME/SillyTavern}"
[ -f server.js ] && [ -f config.yaml ] && [ -d public/scripts/extensions ] || { echo '请在参数中指定已经启动过的酒馆目录'; exit 1; }
mkdir -p plugins public/scripts/extensions/third-party
dest=public/scripts/extensions/third-party/SakuAvatar
if [ "$(dirname "$src")" = "$(cd public/scripts/extensions/third-party && pwd)" ]; then
  dest="$src"
fi
if [ -d "$dest" ] && [ "$(cd "$dest" && pwd)" != "$src" ] && [ ! -f "$dest/.saku-managed" ];then echo '目标已有其他安装，请先检查'; exit 1;fi
node - <<'NODE'
const fs=require('fs'),p='config.yaml',s=fs.readFileSync(p,'utf8')
const re=/^enableServerPlugins:[ \t]*(true|false)[ \t]*(?:#.*)?$/m
if(/^enableServerPlugins:/m.test(s)&&!re.test(s))throw Error('请手动核对 enableServerPlugins 配置')
if(!s.match(re)||s.match(re)[1]!=='true'){
 const backup=p+'.saku-'+Date.now()
 fs.copyFileSync(p,backup,fs.constants.COPYFILE_EXCL)
 fs.writeFileSync(p,re.test(s)?s.replace(re,'enableServerPlugins: true'):s+'\nenableServerPlugins: true\n')
 console.log('已备份至 '+backup)
}
NODE
cp "$src/saku-avatar.mjs" plugins/saku-avatar.mjs
mkdir -p "$dest"
if [ "$(cd "$dest" && pwd)" != "$src" ];then cp "$src/manifest.json" "$src/ui.js" "$dest/";touch "$dest/.saku-managed";fi
echo '安装完成，请重启酒馆并停用旧版脚本。'
