# 江城到三峡 · 2027 春节行旅

一份可在电脑和手机上浏览的湖北行程地图：2027 年 2 月 5—12 日，武汉 2 晚、荆州 1 晚、宜昌 3 晚、武汉 1 晚。

点击日期可以联动地图和当天安排；点击景点可以查看介绍。两坝一峡与三峡大坝由浏览者二选一，未确认的备选景点不会进入默认行程。

## 本地预览

在仓库目录运行 `python3 -m http.server 8128`，然后打开 `http://localhost:8128/`。

## GitHub Pages

这是纯静态网站。可从仓库的 `main` 分支根目录发布到 GitHub Pages，资源采用相对路径，兼容项目网站的仓库路径前缀。

地图交互使用 Leaflet 1.9.4，默认底图使用 MapLibre GL JS 6.20.0 与 OpenFreeMap，并通过 MapLibre GL Leaflet 0.1.4 集成。默认样式为中文标注的淡蓝水系。浏览器无法加载矢量地图时，回退到 Esri 世界地形图或 OpenStreetMap。相关许可证保存在 `vendor/` 与 `map-preview/LICENSE.txt`，地图来源和贡献者信息保留在页面中。

网站只包含行程和酒店介绍，住宿金额、账本与部署凭证保存在发布目录以外。

## 地图底图对比

`map-preview/` 是同一湖北路线与武汉点位的地图效果预览，可以切换四种底图。矢量地图使用 MapLibre GL JS 6.20.0 与 OpenFreeMap；MapLibre 的完整许可证见 `map-preview/LICENSE.txt`。

## 宜昌行程优先级

宜昌以G348自驾为核心，自由日可以整天酒店休息，父母可分开活动。两坝一峡、三峡大坝和三峡人家只作备选。`g348-route.js`使用OpenStreetMap公开道路形状；国道路段和衔接示意分色，属于规划参考，实际通行和驾驶以临近出发的路况与导航为准。数据遵循ODbL-1.0并保留OpenStreetMap贡献者署名。
