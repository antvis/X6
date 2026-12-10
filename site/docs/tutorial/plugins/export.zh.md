---
title: 导出
order: 9
---

> **本章节主要介绍导出插件相关的知识，通过阅读，你可以了解到**

- 如何将画布内容通过图片格式导出


## 使用

你可以通过插件 `Export` 将画布内容导出为图片格式，示例：

```ts
import { Graph, Export } from '@antv/x6'

const graph = new Graph({
  background: {
    color: '#F2F7FA',
  },
})

graph.use(new Export())
```

## API

### graph.exportSVG(...)

```ts
exportSVG(fileName?: string, options?: ExportToSVGOptions): void
```

`fileName` 为文件名称，缺省为 `chart`，`ExportToSVGOptions` 描述如下：

| 属性名             | 类型                                       | 默认值 | 必选 | 描述                                                                                                                                                                            |
|--------------------|--------------------------------------------|--------|------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| preserveDimensions | `boolean \| Size`                          | -      |      | 控制导出 SVG 的尺寸；未设置时 width/height 为 100%；设置为 true 时自动计算为图形区域的实际大小；也可传入 `{ width, height }` 显式指定导出尺寸。                              |
| viewBox            | `RectangleLike`                            | -      |      | 设置导出 SVG 的 viewBox                                                                                                                                                         |
| copyStyles         | `boolean`                                  | `true` |      | 是否复制外部样式表中的样式，默认 true。开启后会将节点的计算样式按差异内联到导出的 SVG，以保持页面与导出视觉一致，但会增加导出耗时；若样式已通过 `attrs` 指定或追求速度，可设为 `false`，并结合 `stylesheet` 注入必要 CSS。 |
| stylesheet         | `string`                                   | -      |      | 自定义样式表                                                                                                                                                                    |
| serializeImages    | `boolean`                                  | `true` |      | 是否将 image 元素的 `xlink:href`/`href` 链接转化为 DataURI（导出 PNG/JPEG 时会强制启用）。                                                                                      |
| beforeSerialize    | `(this: Graph, svg: SVGSVGElement) => any` | -      |      | 可以在导出 svg 字符串之前调用 beforeSerialize 来修改它                                                                                                                          |

### graph.exportPNG(...)

```ts
exportPNG(fileName?: string, options?: ExportToImageOptions): void
```

`fileName` 为文件名称，缺省为 `chart`，`ExportToImageOptions` 除了继承上面 `ExportToSVGOptions` 外，还有以下配置：

| 属性名          | 类型                  | 默认值 | 必选 | 描述                                                                               |
|-----------------|-----------------------|--------|------|----------------------------------------------------------------------------------|
| width           | `number`                | -         |      | 导出图片的宽度                                                                     |
| height          | `number`                | -         |      | 导出图片的高度                                                                     |
| ratio           | `number`                | `1`       |      | 输出缩放比例（如设备像素比），用于计算导出分辨率。                                   |
| backgroundColor | `string`                | `'white'` |      | 导出图片的背景色。                                                                 |
| padding         | `NumberExt.SideOptions` | -         |      | 图片的 padding                                                                     |
| quality         | `number`                | -         |      | 图片质量，可以从 0 到 1 的区间内选择图片的质量。如果超出取值范围，将会使用默认值 0.92 |

#### 实验性 HTML-in-Canvas 栅格化

PNG/JPEG 导出可通过 `graph.toPNGAsync({ htmlInCanvas: true })` 显式启用（回调和下载 API 同样支持）；默认仍使用原有 SVG 图片路径。此浏览器 API 尚未广泛支持。能力检测、画布位图转换、绘制失败或等待 paint/解码超过 5 秒时会降级到原有路径；原路径仍可能遗漏 HTML 或 canvas，且保留其原有失败行为。超时仅覆盖实验性栅格化，不覆盖 SVG 图片序列化或降级路径。

嵌套 canvas 会被快照为 PNG；被跨域资源污染的 canvas 无法快照。传入自定义 `beforeSerialize` 时为保留钩子语义，直接使用原路径。SVG 克隆沿用原有 `viewBox`、尺寸、padding、ratio、背景、`copyStyles`、`stylesheet` 和强制 `serializeImages` 的准备过程；但 `copyStyles: false` 时 HIC 可能受页面 CSS 影响，这些选项尚未全面验证与原路径一致。跨域内容可能被静默省略而不抛异常，能力检测无法发现所有不完整结果。这不是通用截图 API：字体、WebGL、视频、动画、变换、裁剪、视口外内容和导出期间图变化均可能造成缺失或差异。此选项不影响 SVG 导出。使用前请在实际浏览器和应用中验证结果。

### graph.exportJPEG(...)

```ts
exportJPEG(fileName?: string, options?: ExportToImageOptions): void
```

### graph.toSVG(...)

```ts
toSVG(callback: ExportToSVGCallback, options?: ExportToSVGOptions): void
```

### graph.toPNG(...)

```ts
toPNG(callback: ExportToSVGCallback, options?: ExportToImageOptions): void
```

### graph.toJPEG(...)

```ts
toJPEG(callback: ExportToSVGCallback, options?: ExportToImageOptions): void
```

### graph.toSVGAsync(...)

```ts
toSVGAsync(options?: ExportToSVGOptions): Promise<string>
```

### graph.toPNGAsync(...)

```ts
toPNGAsync(options?: ExportToImageOptions): Promise<string>
```

### graph.toJPEGAsync(...)

```ts
toJPEGAsync(options?: ExportToImageOptions): Promise<string>
```
