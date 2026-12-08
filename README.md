# edge-tts

> 基于 [rany2/edge-tts](https://github.com/rany2/edge-tts) 翻译

`edge-tts` 让你可以在 Python 中，或通过 `edge-tts` 与 `edge-playback` 命令行工具，使用 Microsoft Edge 的在线文本转语音服务。

## 安装

    $ uv add edge-tts          # 或：pip install edge-tts

如果只需要使用命令行工具，可以将其安装为工具，或直接运行而无需安装：

    $ uv tool install edge-tts
    $ uvx edge-tts --text "Hello, world!" --write-media hello.mp3

## 命令行

    $ edge-tts --text "Hello, world!" --write-media hello.mp3 --write-subtitles hello.srt

如需立即播放语音，可使用 `edge-playback`，它接受相同的选项，但 `--write-media`、`--write-subtitles` 和 `--list-voices` 除外。除 Windows 外，它需要安装 [mpv](https://mpv.io/)。

    $ edge-playback --text "Hello, world!"

使用 `--list-voices` 列出可用语音，使用 `--voice` 选择语音：

    $ edge-tts --voice ar-EG-SalmaNeural --text "مرحبا كيف حالك؟" --write-media hello.mp3

使用 `--rate`、`--volume` 和 `--pitch` 调整语音。负值请用 `=` 写出，以免被当作选项：

    $ edge-tts --rate=-50% --pitch=-5Hz --text "Hello, world!" --write-media hello.mp3

运行 `edge-tts --help` 查看所有选项。自定义 SSML 不受支持，因为该服务只接受 Microsoft Edge 自身生成的 SSML。

## Python

```python
import edge_tts

edge_tts.Communicate("Hello, world!", "en-GB-SoniaNeural").save_sync("hello.mp3")
```

异步用法、流式输出、字幕和语音选择见 [`examples/`](https://github.com/rany2/edge-tts/tree/main/examples)。

## 故障排查

常见错误（例如 `NoAudioReceived`）及处理方法见 [`TROUBLESHOOTING.md`](https://github.com/rany2/edge-tts/blob/main/TROUBLESHOOTING.md)。

## 开发

```bash
uv sync                            # 根据 uv.lock 创建环境
uv run pre-commit install          # 每次提交时执行 lint、格式化与类型检查
uv run pytest
```

创建 GitHub release 时，版本会自动发布到 PyPI。
