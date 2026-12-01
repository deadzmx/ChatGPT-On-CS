const fs = require('fs');
const path = require('path');

module.exports = async function (params) {
  // locales 目录只在 Windows/Linux 产物里存在；macOS 上直接跳过，避免打包日志刷 ENOENT
  const localesDir = path.join(params.appOutDir, 'locales');

  if (!fs.existsSync(localesDir)) {
    return;
  }

  try {
    const files = await fs.promises.readdir(localesDir);
    for (const file of files) {
      if (!file.endsWith('zh-CN.pak')) {
        await fs.promises.unlink(path.join(localesDir, file));
      }
    }
  } catch (err) {
    console.error('Error removing locales:', err);
  }
};
