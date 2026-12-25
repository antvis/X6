---
title: Export
order: 9
---

> **This chapter mainly introduces the knowledge of the export plugin. By reading, you can learn about**

- How to export the canvas content in image format


## Usage

You can export the canvas content as images via the `Export` plugin. Example:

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

`fileName` is the name of the file, defaulting to `chart`. `ExportToSVGOptions` is described as follows:

| Property Name      | Type                                       | Default Value | Required | Description                                                                                                                                                                            |
|--------------------|--------------------------------------------|---------------|----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| preserveDimensions | `boolean \| Size`                          | -             |          | Controls the exported SVG size. When unset, width/height are `100%`; when `true`, they are auto-calculated to the actual content size; you can also pass `{ width, height }` to explicitly set the export size. |
| viewBox            | `RectangleLike`                            | -             |          | Sets the viewBox of the exported SVG.                                                                                                                                                 |
| copyStyles         | `boolean`                                  | `true`        |          | Whether to copy styles from external stylesheets. When enabled, computed style differences of nodes are inlined into the exported SVG to keep visuals consistent with the page; this adds export time. If you prefer speed or styles are set via `attrs`, set to `false` and pair with `stylesheet` to inject necessary CSS. |
| stylesheet         | `string`                                   | -             |          | Custom stylesheet.                                                                                                                                                                     |
| serializeImages    | `boolean`                                  | `true`        |          | Whether to convert the `xlink:href`/`href` of image elements to DataURI (forced for PNG/JPEG).                                                                                       |
| beforeSerialize    | `(this: Graph, svg: SVGSVGElement) => any` | -             |          | You can call `beforeSerialize` to modify the SVG string before exporting it.                                                                                                         |

### graph.exportPNG(...)

```ts
exportPNG(fileName?: string, options?: ExportToImageOptions): void
```

`fileName` is the name of the file, defaulting to `chart`. `ExportToImageOptions` inherits from the above `ExportToSVGOptions` and has the following additional configurations:

| Property Name      | Type                  | Default Value | Required | Description                                                                               |
|--------------------|-----------------------|---------------|----------|-------------------------------------------------------------------------------------------|
| width              | `number`                | -             |          | Width of the exported image.                                                              |
| height             | `number`                | -             |          | Height of the exported image.                                                             |
| ratio              | `number`                | `1`           |          | Scale factor (e.g., device pixel ratio) used to compute export resolution.                |
| backgroundColor    | `string`                | `'white'`     |          | Background color of the exported image.                                                   |
| padding            | `NumberExt.SideOptions` | -             |          | Padding for the image.                                                                     |
| quality            | `number`                | -             |          | Image quality (0–1). If out of range, the default value `0.92` is used.                  |

#### Experimental HTML-in-Canvas rasterization

PNG/JPEG exports can opt in with `graph.toPNGAsync({ htmlInCanvas: true })` (also supported by the callback and download APIs). The default remains the existing SVG-image renderer. This experimental browser API is not widely available. When capability detection, bitmap conversion, drawing or the 5-second paint/decode timeout fails, export falls back to the existing SVG path; that path may still omit HTML or canvas content and retains its existing failure behavior. The timeout covers the experimental rasterization only, not SVG image serialization or the fallback.

Nested canvases are snapshotted to PNG images; tainted canvases cannot be snapshotted. A custom `beforeSerialize` forces the legacy renderer to preserve the hook's semantics. The SVG clone still uses the existing `viewBox`, dimensions, padding, ratio, background, `copyStyles`, `stylesheet` and forced `serializeImages` preparation; however live-document CSS may affect HIC when `copyStyles` is false, and parity for these options has not been established generally. Cross-origin content can be silently omitted without an exception; capability checks cannot detect all incomplete renders. This is not a general screenshot API: fonts, WebGL, video, animations, transforms, clipping, offscreen content and concurrent graph changes can also produce incomplete or different output. The option does not affect SVG export. Validate output in your browser and application before relying on it.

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
