# cadt-icons

> 一个轻量、灵活的 Vue 3 图标库，支持按需引入、动态加载，完美适配现代前端项目。

## 1 特性

- **保留原始语义** – 实心图标保持实心，轮廓图标保持轮廓
- **简单易用** – 支持 `<Lock />` 独立组件和 `<CadtIcon type="lock" />` 统一组件
- **按需加载** – 主入口支持 tree-shaking，异步入口实现代码分割
- **颜色/大小可定制** – 通过 `size` 和 `color` props 灵活控制
- **TypeScript 支持** – 自带类型声明，开发体验友好
- **Vue 3 组合式语法** – 基于 `<script setup>`，性能优秀

## 2 安装

```bash
npm install cadt-icons
# 或
yarn add cadt-icons
```



## 3 快速开始

### 3.1 同步导入（推荐）

直接导入单个图标组件，体积最小，适合大多数场景。

```vue
<template>
  <Lock size="32" color="#ff0000" @click="handleClick" />
</template>

<script setup>
import { Lock } from 'cadt-icons'

const handleClick = () => console.log('clicked')
</script>
```



### 3.2 异步统一组件（类似 uni-icons）

使用 `CadtIcon` 统一组件，通过 `type` 字符串指定图标名称，图标会在使用时动态加载。

```vue
<template>
  <CadtIcon type="lock" size="24" color="blue" />
  <CadtIcon type="user" size="32" color="green" />
</template>

<script setup>
import { CadtIcon } from 'cadt-icons/async'
</script>
```



### 3.3 组合式函数手动加载

通过 `useIcon` 动态获取异步组件，适用于更灵活的控制。

```vue
<template>
  <component :is="iconComponent" size="24" color="orange" />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useIcon } from 'cadt-icons/async'

const iconComponent = ref(null)
onMounted(() => {
  iconComponent.value = useIcon('heart')
})
</script>
```



## 4 API

### 4.1 独立图标组件

每个图标都是一个 Vue 组件，接受以下 props：

| 属性  | 类型              | 默认值           | 描述                      |
| :---- | :---------------- | :--------------- | :------------------------ |
| size  | `number | string` | `24`             | 图标的宽高（px）          |
| color | `string`          | `'currentColor'` | 图标颜色，支持 CSS 颜色值 |

此外，所有原生属性（如 `class`、`style`、`@click` 等）会自动透传到内部的 `<svg>` 元素。

### 4.2 统一组件 `CadtIcon`

| 属性  | 类型              | 默认值           | 描述                              |
| :---- | :---------------- | :--------------- | :-------------------------------- |
| type  | `string`          | **必填**         | 图标名称（kebab-case，如 `lock`） |
| size  | `number | string` | `24`             | 图标的宽高（px）                  |
| color | `string`          | `'currentColor'` | 图标颜色                          |

### 4.3 组合式函数 `useIcon`

```typescript
useIcon(type: string): Component
```

- **参数**：图标名称（kebab-case，如 `lock`）
- **返回**：一个异步组件，可直接用于 `<component :is="..." />`

## 5 图标列表

### 5.1 图标完整列表

本库包含 **574** 个图标，涵盖 UI、媒体、编辑、形状、游戏、物品、自然等多种分类。

以下按原始分类列出所有图标，包含中文名和对应的 `type`（kebab-case，用于 `<CadtIcon type="...">`）以及组件名（PascalCase，用于独立导入）。共 **574** 个图标。

#### （1）用户界面

| 中文名    | 组件 type          | 组件名            |
| :-------- | :----------------- | :---------------- |
| 上锁      | lock               | Lock              |
| 不可见    | invisible          | Invisible         |
| 休息      | rest               | Rest              |
| 保存      | save               | Save              |
| 信息      | info               | Info              |
| 删除用户  | user-delete        | UserDelete        |
| 刷新      | refresh            | Refresh           |
| 加载2     | loading2           | Loading2          |
| 加载3     | loading3           | Loading3          |
| 加载4     | loading4           | Loading4          |
| 加载5     | loading5           | Loading5          |
| 加载      | loading            | Loading           |
| 叉号      | close              | Close             |
| 双感叹号  | double-exclamation | DoubleExclamation |
| 可见      | visible            | Visible           |
| 向右旋转  | rotate-right       | RotateRight       |
| 向左旋转  | rotate-left        | RotateLeft        |
| 圆圈      | circle             | Circle            |
| 对勾      | check              | Check             |
| 展开2     | expand2            | Expand2           |
| 展开3     | expand3            | Expand3           |
| 展开4     | expand4            | Expand4           |
| 展开      | expand             | Expand            |
| 开关      | toggle             | Toggle            |
| 开关关闭  | toggle-off         | ToggleOff         |
| 开关开启  | toggle-on          | ToggleOn          |
| 感叹号    | exclamation        | Exclamation       |
| 提醒用户  | user-alert         | UserAlert         |
| 搜索      | search             | Search            |
| 放大      | zoom-in            | ZoomIn            |
| 朋友      | friend             | Friend            |
| 浅色模式2 | light-mode2        | LightMode2        |
| 浅色模式  | light-mode         | LightMode         |
| 深色模式2 | dark-mode2         | DarkMode2         |
| 深色模式  | dark-mode          | DarkMode          |
| 添加用户  | user-add           | UserAdd           |
| 滑块      | slider             | Slider            |
| 用户      | user               | User              |
| 用户列表  | user-list          | UserList          |
| 用户头像2 | avatar2            | Avatar2           |
| 用户头像  | avatar             | Avatar            |
| 用户界面  | user-interface     | UserInterface     |
| 用户组    | group              | Group             |
| 禁止      | forbidden          | Forbidden         |
| 移除用户  | user-remove        | UserRemove        |
| 缩小      | zoom-out           | ZoomOut           |
| 网格2     | grid2              | Grid2             |
| 网格3     | grid3              | Grid3             |
| 网格4     | grid4              | Grid4             |
| 网格5     | grid5              | Grid5             |
| 网格6     | grid6              | Grid6             |
| 网格7     | grid7              | Grid7             |
| 网格      | grid               | Grid              |
| 网格添加  | grid-add           | GridAdd           |
| 菜单2     | menu2              | Menu2             |
| 菜单3     | menu3              | Menu3             |
| 菜单4     | menu4              | Menu4             |
| 菜单5     | menu5              | Menu5             |
| 菜单6     | menu6              | Menu6             |
| 菜单7     | menu7              | Menu7             |
| 菜单      | menu               | Menu              |
| 菜单打开  | menu-open          | MenuOpen          |
| 菜单添加  | menu-add           | MenuAdd           |
| 解锁      | unlock             | Unlock            |
| 设置2     | settings2          | Settings2         |
| 设置      | settings           | Settings          |
| 调整      | adjust             | Adjust            |
| 还原2     | undo2              | Undo2             |
| 还原3     | undo3              | Undo3             |
| 还原4     | undo4              | Undo4             |
| 还原      | undo               | Undo              |
| 进度条    | progress-bar       | ProgressBar       |
| 问号      | question           | Question          |
| 验证用户  | user-verify        | UserVerify        |

------

#### （2）媒体与科技

| 中文名     | 组件 type      | 组件名        |
| :--------- | :------------- | :------------ |
| 上一个     | previous       | Previous      |
| 上一帧     | prev-frame     | PrevFrame     |
| 上传       | upload         | Upload        |
| 下一个     | next           | Next          |
| 下一帧     | next-frame     | NextFrame     |
| 下载       | download       | Download      |
| 主机       | host           | Host          |
| 书签       | bookmark       | Bookmark      |
| 二维码     | qrcode         | Qrcode        |
| 云端上传   | cloud-upload   | CloudUpload   |
| 云端下载   | cloud-download | CloudDownload |
| 互联网     | internet       | Internet      |
| 代码       | code           | Code          |
| 代码错误   | code-error     | CodeError     |
| 位置       | location       | Location      |
| 保护       | protect        | Protect       |
| 信用卡     | credit-card    | CreditCard    |
| 停止       | stop           | Stop          |
| 储存卡     | sd-card        | SdCard        |
| 分享2      | share2         | Share2        |
| 分享       | share          | Share         |
| 图像       | image          | Image         |
| 地球       | earth          | Earth         |
| 垃圾桶     | trash          | Trash         |
| 头戴式耳机 | headphones     | Headphones    |
| 导入       | import         | Import        |
| 导出       | export         | Export        |
| 平板       | tablet         | Tablet        |
| 录像       | video-recorder | VideoRecorder |
| 录制       | record         | Record        |
| 快进       | fast-forward   | FastForward   |
| 快退       | rewind         | Rewind        |
| 手机       | smartphone     | Smartphone    |
| 手表       | watch          | Watch         |
| 提及       | mention        | Mention       |
| 摄像头     | camera         | Camera        |
| 播放       | play           | Play          |
| 文件       | file           | File          |
| 文件夹     | folder         | Folder        |
| 文档       | document       | Document      |
| 无线网络   | wifi           | Wifi          |
| 无音乐2    | no-music2      | NoMusic2      |
| 无音乐     | no-music       | NoMusic       |
| 日历       | calendar       | Calendar      |
| 时间       | time           | Time          |
| 显示器     | monitor        | Monitor       |
| 暂停       | pause          | Pause         |
| 最后一帧   | last-frame     | LastFrame     |
| 标签       | tag            | Tag           |
| 消息2      | message2       | Message2      |
| 消息       | message        | Message       |
| 游戏手柄   | gamepad        | Gamepad       |
| 灯光       | light          | Light         |
| 点赞       | like           | Like          |
| 点踩       | dislike        | Dislike       |
| 电影       | movie          | Movie         |
| 电池正     | battery-plus   | BatteryPlus   |
| 电池负     | battery-minus  | BatteryMinus  |
| 电源开关   | power          | Power         |
| 电话       | phone          | Phone         |
| 直播2      | live2          | Live2         |
| 直播       | live           | Live          |
| 相机       | camera-alt     | CameraAlt     |
| 移动数据   | mobile-data    | MobileData    |
| 笔记本     | laptop         | Laptop        |
| 老电视     | old-tv         | OldTv         |
| 芯片       | chip           | Chip          |
| 蓝牙       | bluetooth      | Bluetooth     |
| 视频       | video          | Video         |
| 起始帧     | first-frame    | FirstFrame    |
| 连接       | connection     | Connection    |
| 通知       | notification   | Notification  |
| 邮件       | mail           | Mail          |
| 链接       | link           | Link          |
| 键盘       | keyboard       | Keyboard      |
| 闪存盘     | usb-drive      | UsbDrive      |
| 闹钟       | alarm          | Alarm         |
| 静音       | mute           | Mute          |
| 静默       | silent         | Silent        |
| 音乐2      | music2         | Music2        |
| 音乐       | music          | Music         |
| 音量       | volume         | Volume        |
| 音频波形   | waveform       | Waveform      |
| 麦克风     | microphone     | Microphone    |
| 鼠标       | mouse          | Mouse         |

------

#### （3）编辑工具

| 中文名        | 组件 type                | 组件名                 |
| :------------ | :----------------------- | :--------------------- |
| 上对齐2       | align-top2               | AlignTop2              |
| 上对齐        | align-top                | AlignTop               |
| 下划线        | underline                | Underline              |
| 下对齐2       | align-bottom2            | AlignBottom2           |
| 下对齐        | align-bottom             | AlignBottom            |
| 光标不可用2   | cursor-not-allowed2      | CursorNotAllowed2      |
| 光标不可用    | cursor-not-allowed       | CursorNotAllowed       |
| 光标候选      | cursor-candidate         | CursorCandidate        |
| 光标加载2     | cursor-loading2          | CursorLoading2         |
| 光标加载      | cursor-loading           | CursorLoading          |
| 光标垂直调整  | cursor-vertical-resize   | CursorVerticalResize   |
| 光标对角调整2 | cursor-diagnonal-resize2 | CursorDiagonalResize2  |
| 光标对角调整  | cursor-diagnonal-resize  | CursorDiagonalResize   |
| 光标帮助2     | cursor-help2             | CursorHelp2            |
| 光标帮助      | cursor-help              | CursorHelp             |
| 光标忙2       | cursor-wait2             | CursorWait2            |
| 光标忙3       | cursor-wait3             | CursorWait3            |
| 光标忙        | cursor-wait              | CursorWait             |
| 光标手写      | cursor-pointer           | CursorPointer          |
| 光标文本选择  | cursor-text              | CursorText             |
| 光标正常2     | cursor-default2          | CursorDefault2         |
| 光标正常      | cursor-default           | CursorDefault          |
| 光标水平调整  | cursor-ew-resize         | CursorEwResize         |
| 光标移动      | cursor-move              | CursorMove             |
| 光标精准选择  | cursor-crosshair         | CursorCrosshair        |
| 光标链接选择  | cursor-pointer-link      | CursorPointerLink      |
| 分割          | split                    | Split                  |
| 删除线        | strikethrough            | Strikethrough          |
| 取色器        | color-picker             | ColorPicker            |
| 右对齐2       | align-right2             | AlignRight2            |
| 右对齐        | align-right              | AlignRight             |
| 垂直居中2     | align-center-vertical2   | AlignCenterVertical2   |
| 垂直居中      | align-center-vertical    | AlignCenterVertical    |
| 填充          | fill                     | Fill                   |
| 复制          | copy                     | Copy                   |
| 字体2         | font2                    | Font2                  |
| 字体          | font                     | Font                   |
| 左对齐2       | align-left2              | AlignLeft2             |
| 左对齐        | align-left               | AlignLeft              |
| 撤销          | undo-action              | UndoAction             |
| 文本          | text                     | Text                   |
| 斜体          | italic                   | Italic                 |
| 框架          | frame                    | Frame                  |
| 橡皮          | eraser                   | Eraser                 |
| 水平居中2     | align-center-horizontal2 | AlignCenterHorizontal2 |
| 水平居中      | align-center-horizontal  | AlignCenterHorizontal  |
| 画刷          | brush                    | Brush                  |
| 画笔          | paintbrush               | Paintbrush             |
| 粗体          | bold                     | Bold                   |
| 调色盘        | palette                  | Palette                |
| 轮廓          | outline                  | Outline                |
| 选择          | select                   | Select                 |
| 重做          | redo                     | Redo                   |
| 钢笔          | pen                      | Pen                    |
| 铅笔          | pencil                   | Pencil                 |

------

#### （4）形状与符号

| 中文名       | 组件 type             | 组件名              |
| :----------- | :-------------------- | :------------------ |
| 123          | number-123            | Number123           |
| ABC          | abc                   | Abc                 |
| A            | a                     | A                   |
| B            | b                     | B                   |
| C            | c                     | C                   |
| D            | d                     | D                   |
| E            | e                     | E                   |
| F            | f                     | F                   |
| G            | g                     | G                   |
| H            | h                     | H                   |
| I            | i                     | I                   |
| J            | j                     | J                   |
| K            | k                     | K                   |
| L            | l                     | L                   |
| M            | m                     | M                   |
| N            | n                     | N                   |
| O            | o                     | O                   |
| P            | p                     | P                   |
| Q            | q                     | Q                   |
| R            | r                     | R                   |
| S            | s                     | S                   |
| T            | t                     | T                   |
| U            | u                     | U                   |
| V            | v                     | V                   |
| W            | w                     | W                   |
| X            | x                     | X                   |
| Y            | y                     | Y                   |
| Z            | z                     | Z                   |
| 一           | one                   | One                 |
| 七           | seven                 | Seven               |
| 七角星       | seven-pointed-star    | SevenPointedStar    |
| 七边形       | heptagon              | Heptagon            |
| 三           | three                 | Three               |
| 三角形       | triangle              | Triangle            |
| 三角星       | three-pointed-star    | ThreePointedStar    |
| 上箭头2      | arrow-up2             | ArrowUp2            |
| 上箭头3      | arrow-up3             | ArrowUp3            |
| 上箭头       | arrow-up              | ArrowUp             |
| 下箭头2      | arrow-down2           | ArrowDown2          |
| 下箭头3      | arrow-down3           | ArrowDown3          |
| 下箭头       | arrow-down            | ArrowDown           |
| 不等于       | not-equal             | NotEqual            |
| 乘号2        | multiply2             | Multiply2           |
| 乘号3        | multiply3             | Multiply3           |
| 乘号         | multiply              | Multiply            |
| 九           | nine                  | Nine                |
| 二           | two                   | Two                 |
| 五           | five                  | Five                |
| 五角星       | five-pointed-star     | FivePointedStar     |
| 五边形       | pentagon              | Pentagon            |
| 人民币或日元 | cny-symbol            | CnySymbol           |
| 元           | yuan                  | Yuan                |
| 八           | eight                 | Eight               |
| 六           | six                   | Six                 |
| 六角星       | six-pointed-star      | SixPointedStar      |
| 六边形       | hexagon               | Hexagon             |
| 円           | yen                   | Yen                 |
| 减号         | minus                 | Minus               |
| 函数         | function              | Function            |
| 加号         | plus                  | Plus                |
| 半圆         | semicircle            | Semicircle          |
| 卢布         | ruble                 | Ruble               |
| 卢比         | rupee                 | Rupee               |
| 右箭头2      | arrow-right2          | ArrowRight2         |
| 右箭头3      | arrow-right3          | ArrowRight3         |
| 右箭头       | arrow-right           | ArrowRight          |
| 四           | four                  | Four                |
| 四分之一圆   | quarter-circle        | QuarterCircle       |
| 四分之三圆   | three-quarter-circle  | ThreeQuarterCircle  |
| 四角星       | four-pointed-star     | FourPointedStar     |
| 四边形       | quadrilateral         | Quadrilateral       |
| 圆形         | circle-shape          | CircleShape         |
| 大于号       | greater-than          | GreaterThan         |
| 大于等于     | greater-than-or-equal | GreaterThanOrEqual  |
| 奈拉         | naira                 | Naira               |
| 小于号       | less-than             | LessThan            |
| 小于等于     | less-than-or-equal    | LessThanOrEqual     |
| 左箭头2      | arrow-left2           | ArrowLeft2          |
| 左箭头3      | arrow-left3           | ArrowLeft3          |
| 左箭头       | arrow-left            | ArrowLeft           |
| 派           | pi                    | Pi                  |
| 平行四边形   | parallelogram         | Parallelogram       |
| 无限         | infinity              | Infinity            |
| 根号         | sqrt                  | Sqrt                |
| 梯形         | trapezoid             | Trapezoid           |
| 椭圆         | ellipse               | Ellipse             |
| 欧元         | euro                  | Euro                |
| 正方形       | square                | Square              |
| 比特币       | bitcoin               | Bitcoin             |
| 泰铢         | baht                  | Baht                |
| 百分号       | percent               | Percent             |
| 直角梯形     | right-trapezoid       | RightTrapezoid      |
| 等号         | equals                | Equals              |
| 等边三角形   | equilateral-triangle  | EquilateralTriangle |
| 约等于       | approx-equal          | ApproxEqual         |
| 线性         | linear                | Linear              |
| 缓入         | ease-in               | EaseIn              |
| 缓入出       | ease-in-out           | EaseInOut           |
| 缓出         | ease-out              | EaseOut             |
| 美元2        | dollar2               | Dollar2             |
| 美元         | dollar                | Dollar              |
| 胶囊         | capsule               | Capsule             |
| 英镑         | pound                 | Pound               |
| 菱形         | diamond               | Diamond             |
| 表情10       | emoji10               | Emoji10             |
| 表情11       | emoji11               | Emoji11             |
| 表情12       | emoji12               | Emoji12             |
| 表情13       | emoji13               | Emoji13             |
| 表情14       | emoji14               | Emoji14             |
| 表情15       | emoji15               | Emoji15             |
| 表情16       | emoji16               | Emoji16             |
| 表情17       | emoji17               | Emoji17             |
| 表情18       | emoji18               | Emoji18             |
| 表情19       | emoji19               | Emoji19             |
| 表情20       | emoji20               | Emoji20             |
| 表情2        | emoji2                | Emoji2              |
| 表情3        | emoji3                | Emoji3              |
| 表情4        | emoji4                | Emoji4              |
| 表情5        | emoji5                | Emoji5              |
| 表情6        | emoji6                | Emoji6              |
| 表情7        | emoji7                | Emoji7              |
| 表情8        | emoji8                | Emoji8              |
| 表情9        | emoji9                | Emoji9              |
| 表情         | emoji                 | Emoji               |
| 里拉         | lira                  | Lira                |
| 钝角三角形   | obtuse-triangle       | ObtuseTriangle      |
| 锐角三角形   | acute-triangle        | AcuteTriangle       |
| 长方形       | rectangle             | Rectangle           |
| 除号2        | divide2               | Divide2             |
| 除号         | divide                | Divide              |
| 零           | zero                  | Zero                |
| 韩元         | won                   | Won                 |

------

#### （5）游戏

| 中文名      | 组件 type    | 组件名      |
| :---------- | :----------- | :---------- |
| 一倍        | x1           | X1          |
| 万圣节      | halloween    | Halloween   |
| 三倍        | x3           | X3          |
| 两倍        | x2           | X2          |
| 俄罗斯方块I | tetromino-i  | TetrominoI  |
| 俄罗斯方块J | tetromino-j  | TetrominoJ  |
| 俄罗斯方块L | tetromino-l  | TetrominoL  |
| 俄罗斯方块O | tetromino-o  | TetrominoO  |
| 俄罗斯方块S | tetromino-s  | TetrominoS  |
| 俄罗斯方块T | tetromino-t  | TetrominoT  |
| 俄罗斯方块Z | tetromino-z  | TetrominoZ  |
| 六面骰子2   | dice-num2    | DiceNum2    |
| 六面骰子3   | dice-num3    | DiceNum3    |
| 六面骰子4   | dice-num4    | DiceNum4    |
| 六面骰子5   | dice-num5    | DiceNum5    |
| 六面骰子6   | dice-num6    | DiceNum6    |
| 六面骰子    | dice-num1    | DiceNum1    |
| 击中        | hit          | Hit         |
| 卡牌        | card         | Card        |
| 商店        | shop         | Shop        |
| 城镇        | town         | Town        |
| 塔2         | tower2       | Tower2      |
| 塔3         | tower3       | Tower3      |
| 塔4         | tower4       | Tower4      |
| 塔5         | tower5       | Tower5      |
| 塔6         | tower6       | Tower6      |
| 塔          | tower        | Tower       |
| 多张卡牌    | cards        | Cards       |
| 奖杯        | trophy       | Trophy      |
| 女性        | female       | Female      |
| 帐篷        | tent         | Tent        |
| 房子2       | house2       | House2      |
| 房子3       | house3       | House3      |
| 房子4       | house4       | House4      |
| 房子        | house        | House       |
| 拼图10      | puzzle10     | Puzzle10    |
| 拼图11      | puzzle11     | Puzzle11    |
| 拼图12      | puzzle12     | Puzzle12    |
| 拼图2       | puzzle2      | Puzzle2     |
| 拼图3       | puzzle3      | Puzzle3     |
| 拼图4       | puzzle4      | Puzzle4     |
| 拼图5       | puzzle5      | Puzzle5     |
| 拼图6       | puzzle6      | Puzzle6     |
| 拼图7       | puzzle7      | Puzzle7     |
| 拼图8       | puzzle8      | Puzzle8     |
| 拼图9       | puzzle9      | Puzzle9     |
| 拼图        | puzzle       | Puzzle      |
| 排行        | leaderboard  | Leaderboard |
| 方块        | block        | Block       |
| 方块卡      | diamond-card | DiamondCard |
| 村庄        | village      | Village     |
| 梅花        | club         | Club        |
| 梅花卡      | club-card    | ClubCard    |
| 死亡        | death        | Death       |
| 爱心        | heart        | Heart       |
| 男性        | male         | Male        |
| 等级        | level        | Level       |
| 红心        | heart-suit   | HeartSuit   |
| 红心卡      | heart-card   | HeartCard   |
| 经验        | xp           | Xp          |
| 耐力        | stamina      | Stamina     |
| 角色        | character    | Character   |
| 银行        | bank         | Bank        |
| 随机骰子    | random-dice  | RandomDice  |
| 首领        | boss         | Boss        |
| 骰子2       | dice2        | Dice2       |
| 骰子3       | dice3        | Dice3       |
| 骰子4       | dice4        | Dice4       |
| 骰子5       | dice5        | Dice5       |
| 骰子6       | dice6        | Dice6       |
| 骰子        | dice1        | Dice1       |
| 骰子一对    | dice-pair    | DicePair    |
| 骷髅头      | skull        | Skull       |
| 鬼魂        | ghost        | Ghost       |
| 黑桃        | spade        | Spade       |
| 黑桃卡      | spade-card   | SpadeCard   |

------

#### （6）物品

| 中文名   | 组件 type    | 组件名      |
| :------- | :----------- | :---------- |
| 三叉戟   | trident      | Trident     |
| 书       | book         | Book        |
| 元宝     | gold-ingot   | GoldIngot   |
| 刀2      | knife2       | Knife2      |
| 刀       | knife        | Knife       |
| 剑       | sword        | Sword       |
| 剪刀     | scissors     | Scissors    |
| 匕首     | dagger       | Dagger      |
| 医疗箱   | medkit       | Medkit      |
| 单只靴子 | boot-single  | BootSingle  |
| 回形针   | paperclip    | Paperclip   |
| 图钉     | pushpin      | Pushpin     |
| 地图     | map          | Map         |
| 墓碑     | tombstone    | Tombstone   |
| 头盔2    | helmet2      | Helmet2     |
| 头盔3    | helmet3      | Helmet3     |
| 头盔     | helmet       | Helmet      |
| 子弹     | bullet       | Bullet      |
| 导弹     | missile      | Missile     |
| 工具箱   | toolbox      | Toolbox     |
| 干草叉   | pitchfork    | Pitchfork   |
| 弓       | bow          | Bow         |
| 手枪     | pistol       | Pistol      |
| 扩音器   | megaphone    | Megaphone   |
| 扳手     | wrench       | Wrench      |
| 护腿     | leggings     | Leggings    |
| 指南针   | compass      | Compass     |
| 放射性   | radioactive  | Radioactive |
| 斧头     | axe          | Axe         |
| 星币2    | starburst2   | Starburst2  |
| 星币     | starburst    | Starburst   |
| 棍子     | stick        | Stick       |
| 步枪     | rifle        | Rifle       |
| 水晶球   | crystal-ball | CrystalBall |
| 滚筒刷   | roller       | Roller      |
| 漏斗     | funnel       | Funnel      |
| 火把     | torch        | Torch       |
| 灯笼2    | lantern2     | Lantern2    |
| 灯笼3    | lantern3     | Lantern3    |
| 灯笼4    | lantern4     | Lantern4    |
| 灯笼5    | lantern5     | Lantern5    |
| 灯笼     | lantern      | Lantern     |
| 炸弹     | bomb         | Bomb        |
| 王冠     | crown        | Crown       |
| 盾2      | shield2      | Shield2     |
| 盾3      | shield3      | Shield3     |
| 盾       | shield       | Shield      |
| 矛       | spear        | Spear       |
| 石油     | oil          | Oil         |
| 硬币     | coin         | Coin        |
| 磁铁     | magnet       | Magnet      |
| 箭矢     | arrow-ammo   | ArrowAmmo   |
| 箱子     | chest        | Chest       |
| 背包     | backpack     | Backpack    |
| 胸甲     | chestplate   | Chestplate  |
| 药丸     | pill         | Pill        |
| 药水2    | potion2      | Potion2     |
| 药水3    | potion3      | Potion3     |
| 药水     | potion       | Potion      |
| 螺丝刀   | screwdriver  | Screwdriver |
| 钉子     | nail         | Nail        |
| 钉子集   | nails        | Nails       |
| 钓鱼竿   | fishing-rod  | FishingRod  |
| 钥匙     | key          | Key         |
| 钻石     | diamond-1    | Diamond1    |
| 铁砧     | anvil        | Anvil       |
| 铲子     | shovel       | Shovel      |
| 锚       | anchor       | Anchor      |
| 锤子2    | hammer2      | Hammer2     |
| 锤子     | hammer       | Hammer      |
| 锭       | ingot        | Ingot       |
| 锯子     | saw          | Saw         |
| 镐子     | pickaxe      | Pickaxe     |
| 镜子     | mirror       | Mirror      |
| 镰刀     | scythe       | Scythe      |
| 靴子     | boots        | Boots       |
| 马桶塞子 | plunger      | Plunger     |
| 骨头     | bone         | Bone        |
| 魔杖2    | wand2        | Wand2       |
| 魔杖3    | wand3        | Wand3       |
| 魔杖     | wand         | Wand        |
| 鱼钩     | fishhook     | Fishhook    |

------

#### （7）自然与饮食

| 中文名    | 组件 type         | 组件名           |
| :-------- | :---------------- | :--------------- |
| 一杯水    | cup-of-water      | CupOfWater       |
| 一瓶水    | water-bottle      | WaterBottle      |
| 云        | cloud             | Cloud            |
| 仙人掌    | cactus            | Cactus           |
| 动物      | animal            | Animal           |
| 四叶草    | four-leaf-clover  | FourLeafClover   |
| 土豆      | potato            | Potato           |
| 多云      | cloudy            | Cloudy           |
| 多雪      | snowy             | Snowy            |
| 夜晚      | night             | Night            |
| 太阳2     | sun2              | Sun2             |
| 太阳      | sun               | Sun              |
| 山        | mountain          | Mountain         |
| 彩虹      | rainbow           | Rainbow          |
| 星星      | star              | Star             |
| 木头      | wood              | Wood             |
| 树2       | tree2             | Tree2            |
| 树3       | tree3             | Tree3            |
| 树4       | tree4             | Tree4            |
| 树        | tree              | Tree             |
| 树叶      | leaf              | Leaf             |
| 桃子      | peach             | Peach            |
| 梨        | pear              | Pear             |
| 森林2     | forest2           | Forest2          |
| 森林3     | forest3           | Forest3          |
| 森林      | forest            | Forest           |
| 水        | water             | Water            |
| 水母      | jellyfish         | Jellyfish        |
| 河流      | river             | River            |
| 流星      | meteor            | Meteor           |
| 海        | sea               | Sea              |
| 温度      | temperature       | Temperature      |
| 温度上升2 | temperature-up2   | TemperatureUp2   |
| 温度上升  | temperature-up    | TemperatureUp    |
| 温度下降2 | temperature-down2 | TemperatureDown2 |
| 温度下降  | temperature-down  | TemperatureDown  |
| 火        | fire              | Fire             |
| 火腿2     | ham2              | Ham2             |
| 火腿      | ham               | Ham              |
| 熟肉      | cooked-meat       | CookedMeat       |
| 牛        | cow               | Cow              |
| 狐狸      | fox               | Fox              |
| 狗        | dog               | Dog              |
| 狼        | wolf              | Wolf             |
| 猪        | pig               | Pig              |
| 猫        | cat               | Cat              |
| 石头      | stone             | Stone            |
| 竹子      | bamboo            | Bamboo           |
| 竹笋      | bamboo-shoot      | BambooShoot      |
| 羊        | sheep             | Sheep            |
| 肉        | meat              | Meat             |
| 胡萝卜    | carrot            | Carrot           |
| 花2       | flower2           | Flower2          |
| 花3       | flower3           | Flower3          |
| 花        | flower            | Flower           |
| 苹果      | apple             | Apple            |
| 草        | grass             | Grass            |
| 虾        | shrimp            | Shrimp           |
| 雨2       | rain2             | Rain2            |
| 雨        | rain              | Rain             |
| 雪花      | snowflake         | Snowflake        |
| 雷电      | lightning         | Lightning        |
| 雷雨      | thunderstorm      | Thunderstorm     |
| 雾天      | fog               | Fog              |
| 面包2     | bread2            | Bread2           |
| 面包      | bread             | Bread            |
| 风        | wind              | Wind             |
| 香蒲      | cattail           | Cattail          |
| 鱼2       | fish2             | Fish2            |
| 鱼        | fish              | Fish             |



### 5.2 查找图标方法

1. 直接查看 `node_modules/cadt-icons/src/components/` 下的 `.vue` 文件名（去掉 `.vue` 后缀即为组件名）。
2. 在使用 `CadtIcon` 时，`type` 属性使用组件名的小写 kebab 形式（例如 `UserAdd` → `user-add`）。
3. 也可以使用下面的示例页面进行查询：

```vue
<script setup>
import { ref, computed } from 'vue'
import { CadtIcon } from 'cadt-icons/async'

// ---------- 分类定义 ----------
const categories = [
  { id: 'all', name: '全部' },
  { id: 'ui', name: '用户界面' },
  { id: 'media', name: '媒体与科技' },
  { id: 'edit', name: '编辑工具' },
  { id: 'shape', name: '形状与符号' },
  { id: 'game', name: '游戏' },
  { id: 'item', name: '物品' },
  { id: 'nature', name: '自然与饮食' },
]

// ---------- 图标数据（完整 574 个，基于最新映射）----------
// 每个条目：{ cat, title, type, component }
const iconsData = [
  // 1. 用户界面 (94个)
  { cat: 'ui', title: '上锁', type: 'lock', component: 'Lock' },
  { cat: 'ui', title: '不可见', type: 'invisible', component: 'Invisible' },
  { cat: 'ui', title: '休息', type: 'rest', component: 'Rest' },
  { cat: 'ui', title: '保存', type: 'save', component: 'Save' },
  { cat: 'ui', title: '信息', type: 'info', component: 'Info' },
  { cat: 'ui', title: '删除用户', type: 'user-delete', component: 'UserDelete' },
  { cat: 'ui', title: '刷新', type: 'refresh', component: 'Refresh' },
  { cat: 'ui', title: '加载', type: 'loading', component: 'Loading' },
  { cat: 'ui', title: '加载2', type: 'loading2', component: 'Loading2' },
  { cat: 'ui', title: '加载3', type: 'loading3', component: 'Loading3' },
  { cat: 'ui', title: '加载4', type: 'loading4', component: 'Loading4' },
  { cat: 'ui', title: '加载5', type: 'loading5', component: 'Loading5' },
  { cat: 'ui', title: '叉号', type: 'close', component: 'Close' },
  { cat: 'ui', title: '双感叹号', type: 'double-exclamation', component: 'DoubleExclamation' },
  { cat: 'ui', title: '可见', type: 'visible', component: 'Visible' },
  { cat: 'ui', title: '向右旋转', type: 'rotate-right', component: 'RotateRight' },
  { cat: 'ui', title: '向左旋转', type: 'rotate-left', component: 'RotateLeft' },
  { cat: 'ui', title: '圆圈', type: 'circle', component: 'Circle' },
  { cat: 'ui', title: '对勾', type: 'check', component: 'Check' },
  { cat: 'ui', title: '展开', type: 'expand', component: 'Expand' },
  { cat: 'ui', title: '展开2', type: 'expand2', component: 'Expand2' },
  { cat: 'ui', title: '展开3', type: 'expand3', component: 'Expand3' },
  { cat: 'ui', title: '展开4', type: 'expand4', component: 'Expand4' },
  { cat: 'ui', title: '开关', type: 'toggle', component: 'Toggle' },
  { cat: 'ui', title: '开关关闭', type: 'toggle-off', component: 'ToggleOff' },
  { cat: 'ui', title: '开关开启', type: 'toggle-on', component: 'ToggleOn' },
  { cat: 'ui', title: '感叹号', type: 'exclamation', component: 'Exclamation' },
  { cat: 'ui', title: '提醒用户', type: 'user-alert', component: 'UserAlert' },
  { cat: 'ui', title: '搜索', type: 'search', component: 'Search' },
  { cat: 'ui', title: '放大', type: 'zoom-in', component: 'ZoomIn' },
  { cat: 'ui', title: '朋友', type: 'friend', component: 'Friend' },
  { cat: 'ui', title: '浅色模式', type: 'light-mode', component: 'LightMode' },
  { cat: 'ui', title: '浅色模式2', type: 'light-mode2', component: 'LightMode2' },
  { cat: 'ui', title: '深色模式', type: 'dark-mode', component: 'DarkMode' },
  { cat: 'ui', title: '深色模式2', type: 'dark-mode2', component: 'DarkMode2' },
  { cat: 'ui', title: '添加用户', type: 'user-add', component: 'UserAdd' },
  { cat: 'ui', title: '滑块', type: 'slider', component: 'Slider' },
  { cat: 'ui', title: '用户', type: 'user', component: 'User' },
  { cat: 'ui', title: '用户列表', type: 'user-list', component: 'UserList' },
  { cat: 'ui', title: '用户头像', type: 'avatar', component: 'Avatar' },
  { cat: 'ui', title: '用户头像2', type: 'avatar2', component: 'Avatar2' },
  { cat: 'ui', title: '用户界面', type: 'user-interface', component: 'UserInterface' },
  { cat: 'ui', title: '用户组', type: 'group', component: 'Group' },
  { cat: 'ui', title: '禁止', type: 'forbidden', component: 'Forbidden' },
  { cat: 'ui', title: '移除用户', type: 'user-remove', component: 'UserRemove' },
  { cat: 'ui', title: '缩小', type: 'zoom-out', component: 'ZoomOut' },
  { cat: 'ui', title: '网格', type: 'grid', component: 'Grid' },
  { cat: 'ui', title: '网格2', type: 'grid2', component: 'Grid2' },
  { cat: 'ui', title: '网格3', type: 'grid3', component: 'Grid3' },
  { cat: 'ui', title: '网格4', type: 'grid4', component: 'Grid4' },
  { cat: 'ui', title: '网格5', type: 'grid5', component: 'Grid5' },
  { cat: 'ui', title: '网格6', type: 'grid6', component: 'Grid6' },
  { cat: 'ui', title: '网格7', type: 'grid7', component: 'Grid7' },
  { cat: 'ui', title: '网格添加', type: 'grid-add', component: 'GridAdd' },
  { cat: 'ui', title: '菜单', type: 'menu', component: 'Menu' },
  { cat: 'ui', title: '菜单2', type: 'menu2', component: 'Menu2' },
  { cat: 'ui', title: '菜单3', type: 'menu3', component: 'Menu3' },
  { cat: 'ui', title: '菜单4', type: 'menu4', component: 'Menu4' },
  { cat: 'ui', title: '菜单5', type: 'menu5', component: 'Menu5' },
  { cat: 'ui', title: '菜单6', type: 'menu6', component: 'Menu6' },
  { cat: 'ui', title: '菜单7', type: 'menu7', component: 'Menu7' },
  { cat: 'ui', title: '菜单打开', type: 'menu-open', component: 'MenuOpen' },
  { cat: 'ui', title: '菜单添加', type: 'menu-add', component: 'MenuAdd' },
  { cat: 'ui', title: '解锁', type: 'unlock', component: 'Unlock' },
  { cat: 'ui', title: '设置', type: 'settings', component: 'Settings' },
  { cat: 'ui', title: '设置2', type: 'settings2', component: 'Settings2' },
  { cat: 'ui', title: '调整', type: 'adjust', component: 'Adjust' },
  { cat: 'ui', title: '还原', type: 'undo', component: 'Undo' },
  { cat: 'ui', title: '还原2', type: 'undo2', component: 'Undo2' },
  { cat: 'ui', title: '还原3', type: 'undo3', component: 'Undo3' },
  { cat: 'ui', title: '还原4', type: 'undo4', component: 'Undo4' },
  { cat: 'ui', title: '进度条', type: 'progress-bar', component: 'ProgressBar' },
  { cat: 'ui', title: '问号', type: 'question', component: 'Question' },
  { cat: 'ui', title: '验证用户', type: 'user-verify', component: 'UserVerify' },

  // 2. 媒体与科技 (88个)
  { cat: 'media', title: '上一个', type: 'previous', component: 'Previous' },
  { cat: 'media', title: '下一个', type: 'next', component: 'Next' },
  { cat: 'media', title: '上一帧', type: 'prev-frame', component: 'PrevFrame' },
  { cat: 'media', title: '下一帧', type: 'next-frame', component: 'NextFrame' },
  { cat: 'media', title: '上传', type: 'upload', component: 'Upload' },
  { cat: 'media', title: '下载', type: 'download', component: 'Download' },
  { cat: 'media', title: '主机', type: 'host', component: 'Host' },
  { cat: 'media', title: '书签', type: 'bookmark', component: 'Bookmark' },
  { cat: 'media', title: '二维码', type: 'qrcode', component: 'Qrcode' },
  { cat: 'media', title: '云端上传', type: 'cloud-upload', component: 'CloudUpload' },
  { cat: 'media', title: '云端下载', type: 'cloud-download', component: 'CloudDownload' },
  { cat: 'media', title: '互联网', type: 'internet', component: 'Internet' },
  { cat: 'media', title: '代码', type: 'code', component: 'Code' },
  { cat: 'media', title: '代码错误', type: 'code-error', component: 'CodeError' },
  { cat: 'media', title: '位置', type: 'location', component: 'Location' },
  { cat: 'media', title: '保护', type: 'protect', component: 'Protect' },
  { cat: 'media', title: '信用卡', type: 'credit-card', component: 'CreditCard' },
  { cat: 'media', title: '停止', type: 'stop', component: 'Stop' },
  { cat: 'media', title: '储存卡', type: 'sd-card', component: 'SdCard' },
  { cat: 'media', title: '分享', type: 'share', component: 'Share' },
  { cat: 'media', title: '分享2', type: 'share2', component: 'Share2' },
  { cat: 'media', title: '图像', type: 'image', component: 'Image' },
  { cat: 'media', title: '地球', type: 'earth', component: 'Earth' },
  { cat: 'media', title: '垃圾桶', type: 'trash', component: 'Trash' },
  { cat: 'media', title: '头戴式耳机', type: 'headphones', component: 'Headphones' },
  { cat: 'media', title: '导入', type: 'import', component: 'Import' },
  { cat: 'media', title: '导出', type: 'export', component: 'Export' },
  { cat: 'media', title: '平板', type: 'tablet', component: 'Tablet' },
  { cat: 'media', title: '录像', type: 'video-recorder', component: 'VideoRecorder' },
  { cat: 'media', title: '录制', type: 'record', component: 'Record' },
  { cat: 'media', title: '快进', type: 'fast-forward', component: 'FastForward' },
  { cat: 'media', title: '快退', type: 'rewind', component: 'Rewind' },
  { cat: 'media', title: '手机', type: 'smartphone', component: 'Smartphone' },
  { cat: 'media', title: '手表', type: 'watch', component: 'Watch' },
  { cat: 'media', title: '提及', type: 'mention', component: 'Mention' },
  { cat: 'media', title: '摄像头', type: 'camera', component: 'Camera' },
  { cat: 'media', title: '播放', type: 'play', component: 'Play' },
  { cat: 'media', title: '文件', type: 'file', component: 'File' },
  { cat: 'media', title: '文件夹', type: 'folder', component: 'Folder' },
  { cat: 'media', title: '文档', type: 'document', component: 'Document' },
  { cat: 'media', title: '无线网络', type: 'wifi', component: 'Wifi' },
  { cat: 'media', title: '无音乐', type: 'no-music', component: 'NoMusic' },
  { cat: 'media', title: '无音乐2', type: 'no-music2', component: 'NoMusic2' },
  { cat: 'media', title: '日历', type: 'calendar', component: 'Calendar' },
  { cat: 'media', title: '时间', type: 'time', component: 'Time' },
  { cat: 'media', title: '显示器', type: 'monitor', component: 'Monitor' },
  { cat: 'media', title: '暂停', type: 'pause', component: 'Pause' },
  { cat: 'media', title: '最后一帧', type: 'last-frame', component: 'LastFrame' },
  { cat: 'media', title: '标签', type: 'tag', component: 'Tag' },
  { cat: 'media', title: '消息', type: 'message', component: 'Message' },
  { cat: 'media', title: '消息2', type: 'message2', component: 'Message2' },
  { cat: 'media', title: '游戏手柄', type: 'gamepad', component: 'Gamepad' },
  { cat: 'media', title: '灯光', type: 'light', component: 'Light' },
  { cat: 'media', title: '点赞', type: 'like', component: 'Like' },
  { cat: 'media', title: '点踩', type: 'dislike', component: 'Dislike' },
  { cat: 'media', title: '电影', type: 'movie', component: 'Movie' },
  { cat: 'media', title: '电池正', type: 'battery-plus', component: 'BatteryPlus' },
  { cat: 'media', title: '电池负', type: 'battery-minus', component: 'BatteryMinus' },
  { cat: 'media', title: '电源开关', type: 'power', component: 'Power' },
  { cat: 'media', title: '电话', type: 'phone', component: 'Phone' },
  { cat: 'media', title: '直播', type: 'live', component: 'Live' },
  { cat: 'media', title: '直播2', type: 'live2', component: 'Live2' },
  { cat: 'media', title: '相机', type: 'camera-alt', component: 'CameraAlt' },
  { cat: 'media', title: '移动数据', type: 'mobile-data', component: 'MobileData' },
  { cat: 'media', title: '笔记本', type: 'laptop', component: 'Laptop' },
  { cat: 'media', title: '老电视', type: 'old-tv', component: 'OldTv' },
  { cat: 'media', title: '芯片', type: 'chip', component: 'Chip' },
  { cat: 'media', title: '蓝牙', type: 'bluetooth', component: 'Bluetooth' },
  { cat: 'media', title: '视频', type: 'video', component: 'Video' },
  { cat: 'media', title: '起始帧', type: 'first-frame', component: 'FirstFrame' },
  { cat: 'media', title: '连接', type: 'connection', component: 'Connection' },
  { cat: 'media', title: '通知', type: 'notification', component: 'Notification' },
  { cat: 'media', title: '邮件', type: 'mail', component: 'Mail' },
  { cat: 'media', title: '链接', type: 'link', component: 'Link' },
  { cat: 'media', title: '键盘', type: 'keyboard', component: 'Keyboard' },
  { cat: 'media', title: '闪存盘', type: 'usb-drive', component: 'UsbDrive' },
  { cat: 'media', title: '闹钟', type: 'alarm', component: 'Alarm' },
  { cat: 'media', title: '静音', type: 'mute', component: 'Mute' },
  { cat: 'media', title: '静默', type: 'silent', component: 'Silent' },
  { cat: 'media', title: '音乐', type: 'music', component: 'Music' },
  { cat: 'media', title: '音乐2', type: 'music2', component: 'Music2' },
  { cat: 'media', title: '音量', type: 'volume', component: 'Volume' },
  { cat: 'media', title: '音频波形', type: 'waveform', component: 'Waveform' },
  { cat: 'media', title: '麦克风', type: 'microphone', component: 'Microphone' },
  { cat: 'media', title: '鼠标', type: 'mouse', component: 'Mouse' },

  // 3. 编辑工具 (54个)
  { cat: 'edit', title: '上对齐', type: 'align-top', component: 'AlignTop' },
  { cat: 'edit', title: '上对齐2', type: 'align-top2', component: 'AlignTop2' },
  { cat: 'edit', title: '下对齐', type: 'align-bottom', component: 'AlignBottom' },
  { cat: 'edit', title: '下对齐2', type: 'align-bottom2', component: 'AlignBottom2' },
  { cat: 'edit', title: '下划线', type: 'underline', component: 'Underline' },
  { cat: 'edit', title: '光标不可用', type: 'cursor-not-allowed', component: 'CursorNotAllowed' },
  { cat: 'edit', title: '光标不可用2', type: 'cursor-not-allowed2', component: 'CursorNotAllowed2' },
  { cat: 'edit', title: '光标候选', type: 'cursor-candidate', component: 'CursorCandidate' },
  { cat: 'edit', title: '光标加载', type: 'cursor-loading', component: 'CursorLoading' },
  { cat: 'edit', title: '光标加载2', type: 'cursor-loading2', component: 'CursorLoading2' },
  { cat: 'edit', title: '光标垂直调整', type: 'cursor-ns-resize', component: 'CursorNsResize' },
  { cat: 'edit', title: '光标对角调整', type: 'cursor-nesw-resize', component: 'CursorNeswResize' },
  { cat: 'edit', title: '光标对角调整2', type: 'cursor-nwse-resize', component: 'CursorNwseResize' },
  { cat: 'edit', title: '光标帮助', type: 'cursor-help', component: 'CursorHelp' },
  { cat: 'edit', title: '光标帮助2', type: 'cursor-help2', component: 'CursorHelp2' },
  { cat: 'edit', title: '光标忙', type: 'cursor-wait', component: 'CursorWait' },
  { cat: 'edit', title: '光标忙2', type: 'cursor-wait2', component: 'CursorWait2' },
  { cat: 'edit', title: '光标忙3', type: 'cursor-wait3', component: 'CursorWait3' },
  { cat: 'edit', title: '光标手写', type: 'cursor-pointer', component: 'CursorPointer' },
  { cat: 'edit', title: '光标文本选择', type: 'cursor-text', component: 'CursorText' },
  { cat: 'edit', title: '光标正常', type: 'cursor-default', component: 'CursorDefault' },
  { cat: 'edit', title: '光标正常2', type: 'cursor-default2', component: 'CursorDefault2' },
  { cat: 'edit', title: '光标水平调整', type: 'cursor-ew-resize', component: 'CursorEwResize' },
  { cat: 'edit', title: '光标移动', type: 'cursor-move', component: 'CursorMove' },
  { cat: 'edit', title: '光标精准选择', type: 'cursor-crosshair', component: 'CursorCrosshair' },
  { cat: 'edit', title: '光标链接选择', type: 'cursor-pointer-link', component: 'CursorPointerLink' },
  { cat: 'edit', title: '分割', type: 'split', component: 'Split' },
  { cat: 'edit', title: '删除线', type: 'strikethrough', component: 'Strikethrough' },
  { cat: 'edit', title: '取色器', type: 'color-picker', component: 'ColorPicker' },
  { cat: 'edit', title: '右对齐', type: 'align-right', component: 'AlignRight' },
  { cat: 'edit', title: '右对齐2', type: 'align-right2', component: 'AlignRight2' },
  { cat: 'edit', title: '垂直居中', type: 'align-center-vertical', component: 'AlignCenterVertical' },
  { cat: 'edit', title: '垂直居中2', type: 'align-center-vertical2', component: 'AlignCenterVertical2' },
  { cat: 'edit', title: '填充', type: 'fill', component: 'Fill' },
  { cat: 'edit', title: '复制', type: 'copy', component: 'Copy' },
  { cat: 'edit', title: '字体', type: 'font', component: 'Font' },
  { cat: 'edit', title: '字体2', type: 'font2', component: 'Font2' },
  { cat: 'edit', title: '左对齐', type: 'align-left', component: 'AlignLeft' },
  { cat: 'edit', title: '左对齐2', type: 'align-left2', component: 'AlignLeft2' },
  { cat: 'edit', title: '撤销', type: 'undo-action', component: 'UndoAction' },
  { cat: 'edit', title: '文本', type: 'text', component: 'Text' },
  { cat: 'edit', title: '斜体', type: 'italic', component: 'Italic' },
  { cat: 'edit', title: '框架', type: 'frame', component: 'Frame' },
  { cat: 'edit', title: '橡皮', type: 'eraser', component: 'Eraser' },
  { cat: 'edit', title: '水平居中', type: 'align-center-horizontal', component: 'AlignCenterHorizontal' },
  { cat: 'edit', title: '水平居中2', type: 'align-center-horizontal2', component: 'AlignCenterHorizontal2' },
  { cat: 'edit', title: '画刷', type: 'brush', component: 'Brush' },
  { cat: 'edit', title: '画笔', type: 'paintbrush', component: 'Paintbrush' },
  { cat: 'edit', title: '粗体', type: 'bold', component: 'Bold' },
  { cat: 'edit', title: '调色盘', type: 'palette', component: 'Palette' },
  { cat: 'edit', title: '轮廓', type: 'outline', component: 'Outline' },
  { cat: 'edit', title: '选择', type: 'select', component: 'Select' },
  { cat: 'edit', title: '重做', type: 'redo', component: 'Redo' },
  { cat: 'edit', title: '钢笔', type: 'pen', component: 'Pen' },
  { cat: 'edit', title: '铅笔', type: 'pencil', component: 'Pencil' },

  // 4. 形状与符号 (约160个)
  { cat: 'shape', title: '123', type: 'number-123', component: 'Number123' },
  { cat: 'shape', title: 'ABC', type: 'abc', component: 'Abc' },
  { cat: 'shape', title: 'A', type: 'a', component: 'A' },
  { cat: 'shape', title: 'B', type: 'b', component: 'B' },
  { cat: 'shape', title: 'C', type: 'c', component: 'C' },
  { cat: 'shape', title: 'D', type: 'd', component: 'D' },
  { cat: 'shape', title: 'E', type: 'e', component: 'E' },
  { cat: 'shape', title: 'F', type: 'f', component: 'F' },
  { cat: 'shape', title: 'G', type: 'g', component: 'G' },
  { cat: 'shape', title: 'H', type: 'h', component: 'H' },
  { cat: 'shape', title: 'I', type: 'i', component: 'I' },
  { cat: 'shape', title: 'J', type: 'j', component: 'J' },
  { cat: 'shape', title: 'K', type: 'k', component: 'K' },
  { cat: 'shape', title: 'L', type: 'l', component: 'L' },
  { cat: 'shape', title: 'M', type: 'm', component: 'M' },
  { cat: 'shape', title: 'N', type: 'n', component: 'N' },
  { cat: 'shape', title: 'O', type: 'o', component: 'O' },
  { cat: 'shape', title: 'P', type: 'p', component: 'P' },
  { cat: 'shape', title: 'Q', type: 'q', component: 'Q' },
  { cat: 'shape', title: 'R', type: 'r', component: 'R' },
  { cat: 'shape', title: 'S', type: 's', component: 'S' },
  { cat: 'shape', title: 'T', type: 't', component: 'T' },
  { cat: 'shape', title: 'U', type: 'u', component: 'U' },
  { cat: 'shape', title: 'V', type: 'v', component: 'V' },
  { cat: 'shape', title: 'W', type: 'w', component: 'W' },
  { cat: 'shape', title: 'X', type: 'x', component: 'X' },
  { cat: 'shape', title: 'Y', type: 'y', component: 'Y' },
  { cat: 'shape', title: 'Z', type: 'z', component: 'Z' },
  { cat: 'shape', title: '一', type: 'one', component: 'One' },
  { cat: 'shape', title: '七', type: 'seven', component: 'Seven' },
  { cat: 'shape', title: '七角星', type: 'seven-pointed-star', component: 'SevenPointedStar' },
  { cat: 'shape', title: '七边形', type: 'heptagon', component: 'Heptagon' },
  { cat: 'shape', title: '三', type: 'three', component: 'Three' },
  { cat: 'shape', title: '三角形', type: 'triangle', component: 'Triangle' },
  { cat: 'shape', title: '三角星', type: 'three-pointed-star', component: 'ThreePointedStar' },
  { cat: 'shape', title: '上箭头2', type: 'arrow-up2', component: 'ArrowUp2' },
  { cat: 'shape', title: '上箭头3', type: 'arrow-up3', component: 'ArrowUp3' },
  { cat: 'shape', title: '上箭头', type: 'arrow-up', component: 'ArrowUp' },
  { cat: 'shape', title: '下箭头2', type: 'arrow-down2', component: 'ArrowDown2' },
  { cat: 'shape', title: '下箭头3', type: 'arrow-down3', component: 'ArrowDown3' },
  { cat: 'shape', title: '下箭头', type: 'arrow-down', component: 'ArrowDown' },
  { cat: 'shape', title: '不等于', type: 'not-equal', component: 'NotEqual' },
  { cat: 'shape', title: '乘号2', type: 'multiply2', component: 'Multiply2' },
  { cat: 'shape', title: '乘号3', type: 'multiply3', component: 'Multiply3' },
  { cat: 'shape', title: '乘号', type: 'multiply', component: 'Multiply' },
  { cat: 'shape', title: '九', type: 'nine', component: 'Nine' },
  { cat: 'shape', title: '二', type: 'two', component: 'Two' },
  { cat: 'shape', title: '五', type: 'five', component: 'Five' },
  { cat: 'shape', title: '五角星', type: 'five-pointed-star', component: 'FivePointedStar' },
  { cat: 'shape', title: '五边形', type: 'pentagon', component: 'Pentagon' },
  { cat: 'shape', title: '人民币或日元', type: 'cny-symbol', component: 'CnySymbol' },
  { cat: 'shape', title: '元', type: 'yuan', component: 'Yuan' },
  { cat: 'shape', title: '八', type: 'eight', component: 'Eight' },
  { cat: 'shape', title: '六', type: 'six', component: 'Six' },
  { cat: 'shape', title: '六角星', type: 'six-pointed-star', component: 'SixPointedStar' },
  { cat: 'shape', title: '六边形', type: 'hexagon', component: 'Hexagon' },
  { cat: 'shape', title: '円', type: 'yen', component: 'Yen' },
  { cat: 'shape', title: '减号', type: 'minus', component: 'Minus' },
  { cat: 'shape', title: '函数', type: 'function', component: 'Function' },
  { cat: 'shape', title: '加号', type: 'plus', component: 'Plus' },
  { cat: 'shape', title: '半圆', type: 'semicircle', component: 'Semicircle' },
  { cat: 'shape', title: '卢布', type: 'ruble', component: 'Ruble' },
  { cat: 'shape', title: '卢比', type: 'rupee', component: 'Rupee' },
  { cat: 'shape', title: '右箭头2', type: 'arrow-right2', component: 'ArrowRight2' },
  { cat: 'shape', title: '右箭头3', type: 'arrow-right3', component: 'ArrowRight3' },
  { cat: 'shape', title: '右箭头', type: 'arrow-right', component: 'ArrowRight' },
  { cat: 'shape', title: '四', type: 'four', component: 'Four' },
  { cat: 'shape', title: '四分之一圆', type: 'quarter-circle', component: 'QuarterCircle' },
  { cat: 'shape', title: '四分之三圆', type: 'three-quarter-circle', component: 'ThreeQuarterCircle' },
  { cat: 'shape', title: '四角星', type: 'four-pointed-star', component: 'FourPointedStar' },
  { cat: 'shape', title: '四边形', type: 'quadrilateral', component: 'Quadrilateral' },
  { cat: 'shape', title: '圆形', type: 'circle-shape', component: 'CircleShape' },
  { cat: 'shape', title: '大于号', type: 'greater-than', component: 'GreaterThan' },
  { cat: 'shape', title: '大于等于', type: 'greater-than-or-equal', component: 'GreaterThanOrEqual' },
  { cat: 'shape', title: '奈拉', type: 'naira', component: 'Naira' },
  { cat: 'shape', title: '小于号', type: 'less-than', component: 'LessThan' },
  { cat: 'shape', title: '小于等于', type: 'less-than-or-equal', component: 'LessThanOrEqual' },
  { cat: 'shape', title: '左箭头2', type: 'arrow-left2', component: 'ArrowLeft2' },
  { cat: 'shape', title: '左箭头3', type: 'arrow-left3', component: 'ArrowLeft3' },
  { cat: 'shape', title: '左箭头', type: 'arrow-left', component: 'ArrowLeft' },
  { cat: 'shape', title: '带派', type: 'dollar-alt', component: 'DollarAlt' },
  { cat: 'shape', title: '平行四边形', type: 'parallelogram', component: 'Parallelogram' },
  { cat: 'shape', title: '无限', type: 'infinity', component: 'Infinity' },
  { cat: 'shape', title: '根号', type: 'sqrt', component: 'Sqrt' },
  { cat: 'shape', title: '梯形', type: 'trapezoid', component: 'Trapezoid' },
  { cat: 'shape', title: '椭圆', type: 'ellipse', component: 'Ellipse' },
  { cat: 'shape', title: '欧元', type: 'euro', component: 'Euro' },
  { cat: 'shape', title: '正方形', type: 'square', component: 'Square' },
  { cat: 'shape', title: '比特币', type: 'bitcoin', component: 'Bitcoin' },
  { cat: 'shape', title: '泰铢', type: 'baht', component: 'Baht' },
  { cat: 'shape', title: '百分号', type: 'percent', component: 'Percent' },
  { cat: 'shape', title: '直角梯形', type: 'right-trapezoid', component: 'RightTrapezoid' },
  { cat: 'shape', title: '等号', type: 'equals', component: 'Equals' },
  { cat: 'shape', title: '等边三角形', type: 'equilateral-triangle', component: 'EquilateralTriangle' },
  { cat: 'shape', title: '约等于', type: 'approx-equal', component: 'ApproxEqual' },
  { cat: 'shape', title: '线性', type: 'linear', component: 'Linear' },
  { cat: 'shape', title: '缓入', type: 'ease-in', component: 'EaseIn' },
  { cat: 'shape', title: '缓入出', type: 'ease-in-out', component: 'EaseInOut' },
  { cat: 'shape', title: '缓出', type: 'ease-out', component: 'EaseOut' },
  { cat: 'shape', title: '美元2', type: 'dollar2', component: 'Dollar2' },
  { cat: 'shape', title: '美元', type: 'dollar', component: 'Dollar' },
  { cat: 'shape', title: '胶囊', type: 'capsule', component: 'Capsule' },
  { cat: 'shape', title: '英镑', type: 'pound', component: 'Pound' },
  { cat: 'shape', title: '菱形', type: 'diamond', component: 'Diamond' },
  { cat: 'shape', title: '表情', type: 'emoji', component: 'Emoji' },
  { cat: 'shape', title: '表情2', type: 'emoji2', component: 'Emoji2' },
  { cat: 'shape', title: '表情3', type: 'emoji3', component: 'Emoji3' },
  { cat: 'shape', title: '表情4', type: 'emoji4', component: 'Emoji4' },
  { cat: 'shape', title: '表情5', type: 'emoji5', component: 'Emoji5' },
  { cat: 'shape', title: '表情6', type: 'emoji6', component: 'Emoji6' },
  { cat: 'shape', title: '表情7', type: 'emoji7', component: 'Emoji7' },
  { cat: 'shape', title: '表情8', type: 'emoji8', component: 'Emoji8' },
  { cat: 'shape', title: '表情9', type: 'emoji9', component: 'Emoji9' },
  { cat: 'shape', title: '表情10', type: 'emoji10', component: 'Emoji10' },
  { cat: 'shape', title: '表情11', type: 'emoji11', component: 'Emoji11' },
  { cat: 'shape', title: '表情12', type: 'emoji12', component: 'Emoji12' },
  { cat: 'shape', title: '表情13', type: 'emoji13', component: 'Emoji13' },
  { cat: 'shape', title: '表情14', type: 'emoji14', component: 'Emoji14' },
  { cat: 'shape', title: '表情15', type: 'emoji15', component: 'Emoji15' },
  { cat: 'shape', title: '表情16', type: 'emoji16', component: 'Emoji16' },
  { cat: 'shape', title: '表情17', type: 'emoji17', component: 'Emoji17' },
  { cat: 'shape', title: '表情18', type: 'emoji18', component: 'Emoji18' },
  { cat: 'shape', title: '表情19', type: 'emoji19', component: 'Emoji19' },
  { cat: 'shape', title: '表情20', type: 'emoji20', component: 'Emoji20' },
  { cat: 'shape', title: '里拉', type: 'lira', component: 'Lira' },
  { cat: 'shape', title: '钝角三角形', type: 'obtuse-triangle', component: 'ObtuseTriangle' },
  { cat: 'shape', title: '锐角三角形', type: 'acute-triangle', component: 'AcuteTriangle' },
  { cat: 'shape', title: '长方形', type: 'rectangle', component: 'Rectangle' },
  { cat: 'shape', title: '除号', type: 'divide', component: 'Divide' },
  { cat: 'shape', title: '除号2', type: 'divide2', component: 'Divide2' },
  { cat: 'shape', title: '零', type: 'zero', component: 'Zero' },
  { cat: 'shape', title: '韩元', type: 'won', component: 'Won' },

  // 5. 游戏 (约60个)
  { cat: 'game', title: '一倍', type: 'x1', component: 'X1' },
  { cat: 'game', title: '万圣节', type: 'halloween', component: 'Halloween' },
  { cat: 'game', title: '三倍', type: 'x3', component: 'X3' },
  { cat: 'game', title: '两倍', type: 'x2', component: 'X2' },
  { cat: 'game', title: '俄罗斯方块I', type: 'tetromino-i', component: 'TetrominoI' },
  { cat: 'game', title: '俄罗斯方块J', type: 'tetromino-j', component: 'TetrominoJ' },
  { cat: 'game', title: '俄罗斯方块L', type: 'tetromino-l', component: 'TetrominoL' },
  { cat: 'game', title: '俄罗斯方块O', type: 'tetromino-o', component: 'TetrominoO' },
  { cat: 'game', title: '俄罗斯方块S', type: 'tetromino-s', component: 'TetrominoS' },
  { cat: 'game', title: '俄罗斯方块T', type: 'tetromino-t', component: 'TetrominoT' },
  { cat: 'game', title: '俄罗斯方块Z', type: 'tetromino-z', component: 'TetrominoZ' },
  { cat: 'game', title: '六面骰子1', type: 'dice-num1', component: 'DiceNum1' },
  { cat: 'game', title: '六面骰子2', type: 'dice-num2', component: 'DiceNum2' },
  { cat: 'game', title: '六面骰子3', type: 'dice-num3', component: 'DiceNum3' },
  { cat: 'game', title: '六面骰子4', type: 'dice-num4', component: 'DiceNum4' },
  { cat: 'game', title: '六面骰子5', type: 'dice-num5', component: 'DiceNum5' },
  { cat: 'game', title: '六面骰子6', type: 'dice-num6', component: 'DiceNum6' },
  { cat: 'game', title: '击中', type: 'hit', component: 'Hit' },
  { cat: 'game', title: '卡牌', type: 'card', component: 'Card' },
  { cat: 'game', title: '商店', type: 'shop', component: 'Shop' },
  { cat: 'game', title: '城镇', type: 'town', component: 'Town' },
  { cat: 'game', title: '塔', type: 'tower', component: 'Tower' },
  { cat: 'game', title: '塔2', type: 'tower2', component: 'Tower2' },
  { cat: 'game', title: '塔3', type: 'tower3', component: 'Tower3' },
  { cat: 'game', title: '塔4', type: 'tower4', component: 'Tower4' },
  { cat: 'game', title: '塔5', type: 'tower5', component: 'Tower5' },
  { cat: 'game', title: '塔6', type: 'tower6', component: 'Tower6' },
  { cat: 'game', title: '多张卡牌', type: 'cards', component: 'Cards' },
  { cat: 'game', title: '奖杯', type: 'trophy', component: 'Trophy' },
  { cat: 'game', title: '女性', type: 'female', component: 'Female' },
  { cat: 'game', title: '帐篷', type: 'tent', component: 'Tent' },
  { cat: 'game', title: '房子', type: 'house', component: 'House' },
  { cat: 'game', title: '房子2', type: 'house2', component: 'House2' },
  { cat: 'game', title: '房子3', type: 'house3', component: 'House3' },
  { cat: 'game', title: '房子4', type: 'house4', component: 'House4' },
  { cat: 'game', title: '拼图', type: 'puzzle', component: 'Puzzle' },
  { cat: 'game', title: '拼图2', type: 'puzzle2', component: 'Puzzle2' },
  { cat: 'game', title: '拼图3', type: 'puzzle3', component: 'Puzzle3' },
  { cat: 'game', title: '拼图4', type: 'puzzle4', component: 'Puzzle4' },
  { cat: 'game', title: '拼图5', type: 'puzzle5', component: 'Puzzle5' },
  { cat: 'game', title: '拼图6', type: 'puzzle6', component: 'Puzzle6' },
  { cat: 'game', title: '拼图7', type: 'puzzle7', component: 'Puzzle7' },
  { cat: 'game', title: '拼图8', type: 'puzzle8', component: 'Puzzle8' },
  { cat: 'game', title: '拼图9', type: 'puzzle9', component: 'Puzzle9' },
  { cat: 'game', title: '拼图10', type: 'puzzle10', component: 'Puzzle10' },
  { cat: 'game', title: '拼图11', type: 'puzzle11', component: 'Puzzle11' },
  { cat: 'game', title: '拼图12', type: 'puzzle12', component: 'Puzzle12' },
  { cat: 'game', title: '排行', type: 'leaderboard', component: 'Leaderboard' },
  { cat: 'game', title: '方块', type: 'block', component: 'Block' },
  { cat: 'game', title: '方块卡', type: 'diamond-card', component: 'DiamondCard' },
  { cat: 'game', title: '村庄', type: 'village', component: 'Village' },
  { cat: 'game', title: '梅花', type: 'club', component: 'Club' },
  { cat: 'game', title: '梅花卡', type: 'club-card', component: 'ClubCard' },
  { cat: 'game', title: '死亡', type: 'death', component: 'Death' },
  { cat: 'game', title: '爱心', type: 'heart', component: 'Heart' },
  { cat: 'game', title: '男性', type: 'male', component: 'Male' },
  { cat: 'game', title: '等级', type: 'level', component: 'Level' },
  { cat: 'game', title: '红心', type: 'heart-suit', component: 'HeartSuit' },
  { cat: 'game', title: '红心卡', type: 'heart-card', component: 'HeartCard' },
  { cat: 'game', title: '经验', type: 'xp', component: 'Xp' },
  { cat: 'game', title: '耐力', type: 'stamina', component: 'Stamina' },
  { cat: 'game', title: '角色', type: 'character', component: 'Character' },
  { cat: 'game', title: '银行', type: 'bank', component: 'Bank' },
  { cat: 'game', title: '随机骰子', type: 'random-dice', component: 'RandomDice' },
  { cat: 'game', title: '首领', type: 'boss', component: 'Boss' },
  { cat: 'game', title: '骰子1', type: 'dice1', component: 'Dice1' },
  { cat: 'game', title: '骰子2', type: 'dice2', component: 'Dice2' },
  { cat: 'game', title: '骰子3', type: 'dice3', component: 'Dice3' },
  { cat: 'game', title: '骰子4', type: 'dice4', component: 'Dice4' },
  { cat: 'game', title: '骰子5', type: 'dice5', component: 'Dice5' },
  { cat: 'game', title: '骰子6', type: 'dice6', component: 'Dice6' },
  { cat: 'game', title: '骰子一对', type: 'dice-pair', component: 'DicePair' },
  { cat: 'game', title: '骷髅头', type: 'skull', component: 'Skull' },
  { cat: 'game', title: '鬼魂', type: 'ghost', component: 'Ghost' },
  { cat: 'game', title: '黑桃', type: 'spade', component: 'Spade' },
  { cat: 'game', title: '黑桃卡', type: 'spade-card', component: 'SpadeCard' },

  // 6. 物品 (约70个)
  { cat: 'item', title: '三叉戟', type: 'trident', component: 'Trident' },
  { cat: 'item', title: '书', type: 'book', component: 'Book' },
  { cat: 'item', title: '元宝', type: 'gold-ingot', component: 'GoldIngot' },
  { cat: 'item', title: '刀', type: 'knife', component: 'Knife' },
  { cat: 'item', title: '刀2', type: 'knife2', component: 'Knife2' },
  { cat: 'item', title: '剑', type: 'sword', component: 'Sword' },
  { cat: 'item', title: '剪刀', type: 'scissors', component: 'Scissors' },
  { cat: 'item', title: '匕首', type: 'dagger', component: 'Dagger' },
  { cat: 'item', title: '医疗箱', type: 'medkit', component: 'Medkit' },
  { cat: 'item', title: '单只靴子', type: 'boot-single', component: 'BootSingle' },
  { cat: 'item', title: '回形针', type: 'paperclip', component: 'Paperclip' },
  { cat: 'item', title: '图钉', type: 'pushpin', component: 'Pushpin' },
  { cat: 'item', title: '地图', type: 'map', component: 'Map' },
  { cat: 'item', title: '墓碑', type: 'tombstone', component: 'Tombstone' },
  { cat: 'item', title: '头盔2', type: 'helmet2', component: 'Helmet2' },
  { cat: 'item', title: '头盔3', type: 'helmet3', component: 'Helmet3' },
  { cat: 'item', title: '头盔', type: 'helmet', component: 'Helmet' },
  { cat: 'item', title: '子弹', type: 'bullet', component: 'Bullet' },
  { cat: 'item', title: '导弹', type: 'missile', component: 'Missile' },
  { cat: 'item', title: '工具箱', type: 'toolbox', component: 'Toolbox' },
  { cat: 'item', title: '干草叉', type: 'pitchfork', component: 'Pitchfork' },
  { cat: 'item', title: '弓', type: 'bow', component: 'Bow' },
  { cat: 'item', title: '手枪', type: 'pistol', component: 'Pistol' },
  { cat: 'item', title: '扩音器', type: 'megaphone', component: 'Megaphone' },
  { cat: 'item', title: '扳手', type: 'wrench', component: 'Wrench' },
  { cat: 'item', title: '护腿', type: 'leggings', component: 'Leggings' },
  { cat: 'item', title: '指南针', type: 'compass', component: 'Compass' },
  { cat: 'item', title: '放射性', type: 'radioactive', component: 'Radioactive' },
  { cat: 'item', title: '斧头', type: 'axe', component: 'Axe' },
  { cat: 'item', title: '星币', type: 'starburst', component: 'Starburst' },
  { cat: 'item', title: '星币2', type: 'starburst2', component: 'Starburst2' },
  { cat: 'item', title: '棍子', type: 'stick', component: 'Stick' },
  { cat: 'item', title: '步枪', type: 'rifle', component: 'Rifle' },
  { cat: 'item', title: '水晶球', type: 'crystal-ball', component: 'CrystalBall' },
  { cat: 'item', title: '滚筒刷', type: 'roller', component: 'Roller' },
  { cat: 'item', title: '漏斗', type: 'funnel', component: 'Funnel' },
  { cat: 'item', title: '火把', type: 'torch', component: 'Torch' },
  { cat: 'item', title: '灯笼', type: 'lantern', component: 'Lantern' },
  { cat: 'item', title: '灯笼2', type: 'lantern2', component: 'Lantern2' },
  { cat: 'item', title: '灯笼3', type: 'lantern3', component: 'Lantern3' },
  { cat: 'item', title: '灯笼4', type: 'lantern4', component: 'Lantern4' },
  { cat: 'item', title: '灯笼5', type: 'lantern5', component: 'Lantern5' },
  { cat: 'item', title: '炸弹', type: 'bomb', component: 'Bomb' },
  { cat: 'item', title: '王冠', type: 'crown', component: 'Crown' },
  { cat: 'item', title: '盾', type: 'shield', component: 'Shield' },
  { cat: 'item', title: '盾2', type: 'shield2', component: 'Shield2' },
  { cat: 'item', title: '盾3', type: 'shield3', component: 'Shield3' },
  { cat: 'item', title: '矛', type: 'spear', component: 'Spear' },
  { cat: 'item', title: '石油', type: 'oil', component: 'Oil' },
  { cat: 'item', title: '硬币', type: 'coin', component: 'Coin' },
  { cat: 'item', title: '磁铁', type: 'magnet', component: 'Magnet' },
  { cat: 'item', title: '箭矢', type: 'arrow-ammo', component: 'ArrowAmmo' },
  { cat: 'item', title: '箱子', type: 'chest', component: 'Chest' },
  { cat: 'item', title: '背包', type: 'backpack', component: 'Backpack' },
  { cat: 'item', title: '胸甲', type: 'chestplate', component: 'Chestplate' },
  { cat: 'item', title: '药丸', type: 'pill', component: 'Pill' },
  { cat: 'item', title: '药水', type: 'potion', component: 'Potion' },
  { cat: 'item', title: '药水2', type: 'potion2', component: 'Potion2' },
  { cat: 'item', title: '药水3', type: 'potion3', component: 'Potion3' },
  { cat: 'item', title: '螺丝刀', type: 'screwdriver', component: 'Screwdriver' },
  { cat: 'item', title: '钉子', type: 'nail', component: 'Nail' },
  { cat: 'item', title: '钉子集', type: 'nails', component: 'Nails' },
  { cat: 'item', title: '钓鱼竿', type: 'fishing-rod', component: 'FishingRod' },
  { cat: 'item', title: '钥匙', type: 'key', component: 'Key' },
  { cat: 'item', title: '钻石', type: 'diamond-1', component: 'Diamond1' },
  { cat: 'item', title: '铁砧', type: 'anvil', component: 'Anvil' },
  { cat: 'item', title: '铲子', type: 'shovel', component: 'Shovel' },
  { cat: 'item', title: '锚', type: 'anchor', component: 'Anchor' },
  { cat: 'item', title: '锤子', type: 'hammer', component: 'Hammer' },
  { cat: 'item', title: '锤子2', type: 'hammer2', component: 'Hammer2' },
  { cat: 'item', title: '锭', type: 'ingot', component: 'Ingot' },
  { cat: 'item', title: '锯子', type: 'saw', component: 'Saw' },
  { cat: 'item', title: '镐子', type: 'pickaxe', component: 'Pickaxe' },
  { cat: 'item', title: '镜子', type: 'mirror', component: 'Mirror' },
  { cat: 'item', title: '镰刀', type: 'scythe', component: 'Scythe' },
  { cat: 'item', title: '靴子', type: 'boots', component: 'Boots' },
  { cat: 'item', title: '马桶塞子', type: 'plunger', component: 'Plunger' },
  { cat: 'item', title: '骨头', type: 'bone', component: 'Bone' },
  { cat: 'item', title: '魔杖', type: 'wand', component: 'Wand' },
  { cat: 'item', title: '魔杖2', type: 'wand2', component: 'Wand2' },
  { cat: 'item', title: '魔杖3', type: 'wand3', component: 'Wand3' },
  { cat: 'item', title: '鱼钩', type: 'fishhook', component: 'Fishhook' },

  // 7. 自然与饮食 (约68个)
  { cat: 'nature', title: '一杯水', type: 'cup-of-water', component: 'CupOfWater' },
  { cat: 'nature', title: '一瓶水', type: 'water-bottle', component: 'WaterBottle' },
  { cat: 'nature', title: '云', type: 'cloud', component: 'Cloud' },
  { cat: 'nature', title: '仙人掌', type: 'cactus', component: 'Cactus' },
  { cat: 'nature', title: '动物', type: 'animal', component: 'Animal' },
  { cat: 'nature', title: '四叶草', type: 'four-leaf-clover', component: 'FourLeafClover' },
  { cat: 'nature', title: '土豆', type: 'potato', component: 'Potato' },
  { cat: 'nature', title: '多云', type: 'cloudy', component: 'Cloudy' },
  { cat: 'nature', title: '多雪', type: 'snowy', component: 'Snowy' },
  { cat: 'nature', title: '夜晚', type: 'night', component: 'Night' },
  { cat: 'nature', title: '太阳2', type: 'sun2', component: 'Sun2' },
  { cat: 'nature', title: '太阳', type: 'sun', component: 'Sun' },
  { cat: 'nature', title: '山', type: 'mountain', component: 'Mountain' },
  { cat: 'nature', title: '彩虹', type: 'rainbow', component: 'Rainbow' },
  { cat: 'nature', title: '星星', type: 'star', component: 'Star' },
  { cat: 'nature', title: '木头', type: 'wood', component: 'Wood' },
  { cat: 'nature', title: '树', type: 'tree', component: 'Tree' },
  { cat: 'nature', title: '树2', type: 'tree2', component: 'Tree2' },
  { cat: 'nature', title: '树3', type: 'tree3', component: 'Tree3' },
  { cat: 'nature', title: '树4', type: 'tree4', component: 'Tree4' },
  { cat: 'nature', title: '树叶', type: 'leaf', component: 'Leaf' },
  { cat: 'nature', title: '桃子', type: 'peach', component: 'Peach' },
  { cat: 'nature', title: '梨', type: 'pear', component: 'Pear' },
  { cat: 'nature', title: '森林', type: 'forest', component: 'Forest' },
  { cat: 'nature', title: '森林2', type: 'forest2', component: 'Forest2' },
  { cat: 'nature', title: '森林3', type: 'forest3', component: 'Forest3' },
  { cat: 'nature', title: '水', type: 'water', component: 'Water' },
  { cat: 'nature', title: '水母', type: 'jellyfish', component: 'Jellyfish' },
  { cat: 'nature', title: '河流', type: 'river', component: 'River' },
  { cat: 'nature', title: '流星', type: 'meteor', component: 'Meteor' },
  { cat: 'nature', title: '海', type: 'sea', component: 'Sea' },
  { cat: 'nature', title: '温度', type: 'temperature', component: 'Temperature' },
  { cat: 'nature', title: '温度上升', type: 'temperature-up', component: 'TemperatureUp' },
  { cat: 'nature', title: '温度上升2', type: 'temperature-up2', component: 'TemperatureUp2' },
  { cat: 'nature', title: '温度下降', type: 'temperature-down', component: 'TemperatureDown' },
  { cat: 'nature', title: '温度下降2', type: 'temperature-down2', component: 'TemperatureDown2' },
  { cat: 'nature', title: '火', type: 'fire', component: 'Fire' },
  { cat: 'nature', title: '火腿', type: 'ham', component: 'Ham' },
  { cat: 'nature', title: '火腿2', type: 'ham2', component: 'Ham2' },
  { cat: 'nature', title: '熟肉', type: 'cooked-meat', component: 'CookedMeat' },
  { cat: 'nature', title: '牛', type: 'cow', component: 'Cow' },
  { cat: 'nature', title: '狐狸', type: 'fox', component: 'Fox' },
  { cat: 'nature', title: '狗', type: 'dog', component: 'Dog' },
  { cat: 'nature', title: '狼', type: 'wolf', component: 'Wolf' },
  { cat: 'nature', title: '猪', type: 'pig', component: 'Pig' },
  { cat: 'nature', title: '猫', type: 'cat', component: 'Cat' },
  { cat: 'nature', title: '石头', type: 'stone', component: 'Stone' },
  { cat: 'nature', title: '竹子', type: 'bamboo', component: 'Bamboo' },
  { cat: 'nature', title: '竹笋', type: 'bamboo-shoot', component: 'BambooShoot' },
  { cat: 'nature', title: '羊', type: 'sheep', component: 'Sheep' },
  { cat: 'nature', title: '肉', type: 'meat', component: 'Meat' },
  { cat: 'nature', title: '胡萝卜', type: 'carrot', component: 'Carrot' },
  { cat: 'nature', title: '花', type: 'flower', component: 'Flower' },
  { cat: 'nature', title: '花2', type: 'flower2', component: 'Flower2' },
  { cat: 'nature', title: '花3', type: 'flower3', component: 'Flower3' },
  { cat: 'nature', title: '苹果', type: 'apple', component: 'Apple' },
  { cat: 'nature', title: '草', type: 'grass', component: 'Grass' },
  { cat: 'nature', title: '虾', type: 'shrimp', component: 'Shrimp' },
  { cat: 'nature', title: '雨', type: 'rain', component: 'Rain' },
  { cat: 'nature', title: '雨2', type: 'rain2', component: 'Rain2' },
  { cat: 'nature', title: '雪花', type: 'snowflake', component: 'Snowflake' },
  { cat: 'nature', title: '雷电', type: 'lightning', component: 'Lightning' },
  { cat: 'nature', title: '雷雨', type: 'thunderstorm', component: 'Thunderstorm' },
  { cat: 'nature', title: '雾天', type: 'fog', component: 'Fog' },
  { cat: 'nature', title: '面包', type: 'bread', component: 'Bread' },
  { cat: 'nature', title: '面包2', type: 'bread2', component: 'Bread2' },
  { cat: 'nature', title: '风', type: 'wind', component: 'Wind' },
  { cat: 'nature', title: '香蒲', type: 'cattail', component: 'Cattail' },
  { cat: 'nature', title: '鱼', type: 'fish', component: 'Fish' },
  { cat: 'nature', title: '鱼2', type: 'fish2', component: 'Fish2' },
]

// ---------- 响应式状态 ----------
const activeCategory = ref('all')
const searchKeyword = ref('')
const searchText = ref('')
const modalVisible = ref(false)
const currentIcon = ref(null)

// 计算过滤后的图标列表
const filteredIcons = computed(() => {
  let list = iconsData
  if (activeCategory.value !== 'all') {
    list = list.filter(icon => icon.cat === activeCategory.value)
  }
  if (searchText.value) {
    const kw = searchText.value.toLowerCase()
    list = list.filter(icon =>
        icon.title.toLowerCase().includes(kw) || icon.type.toLowerCase().includes(kw)
    )
  }
  return list
})

// 当前代码片段（独立导入方式）
const currentCodeSnippet = computed(() => {
  if (!currentIcon.value) return ''
  const comp = currentIcon.value.component
  return `<script setup>
import { ${comp} } from 'cadt-icons';
<\/script>

<template>
  <${comp} size="32" color="#333" />
</template>`
})

function handleSearch() {
  searchText.value = searchKeyword.value.trim()
}

function openModal(icon) {
  currentIcon.value = icon
  modalVisible.value = true
}

function closeModal() {
  modalVisible.value = false
  currentIcon.value = null
}

async function copyType() {
  if (!currentIcon.value) return
  try {
    await navigator.clipboard.writeText(currentIcon.value.type)
    alert(`已复制 type: ${currentIcon.value.type}`)
  } catch (err) {
    console.error('复制失败', err)
  }
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(currentCodeSnippet.value)
    alert('代码已复制到剪贴板')
  } catch (err) {
    console.error('复制失败', err)
  }
}
</script>

<template>
  <div class="app">
    <!-- 左侧分类 -->
    <aside class="sidebar">
      <div class="category-title">分类</div>
      <ul class="category-list">
        <li
            v-for="cat in categories"
            :key="cat.id"
            :class="{ active: activeCategory === cat.id }"
            @click="activeCategory = cat.id"
        >
          {{ cat.name }}
        </li>
      </ul>
    </aside>

    <!-- 右侧主区域 -->
    <main class="main">
      <div class="search-bar">
        <input
            v-model="searchKeyword"
            type="text"
            placeholder="输入图标名称或 type 搜索..."
            @keyup.enter="handleSearch"
        />
        <button @click="handleSearch">搜索</button>
      </div>

      <div class="icon-grid">
        <div
            v-for="icon in filteredIcons"
            :key="icon.type"
            class="icon-card"
            @click="openModal(icon)"
        >
          <div class="icon-display">
            <CadtIcon :type="icon.type" size="32" />
          </div>
          <span class="icon-name">{{ icon.title }}</span>
        </div>
      </div>
    </main>

    <!-- 弹层（模态框） -->
    <Teleport to="body">
      <div v-if="modalVisible" class="modal-overlay" @click.self="closeModal">
        <div class="modal-container">
          <div class="modal-left">
            <CadtIcon :type="currentIcon?.type" size="64" />
          </div>
          <div class="modal-right">
            <div class="modal-title">{{ currentIcon?.title }}</div>
            <div class="modal-code">
              <pre><code>{{ currentCodeSnippet }}</code></pre>
            </div>
            <div class="modal-buttons">
              <button @click="copyType">复制图标 type</button>
              <button @click="copyCode">复制代码</button>
            </div>
          </div>
          <button class="modal-close" @click="closeModal">×</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app {
  display: flex;
  height: 100vh;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  background: #f5f7fb;
}

/* 侧边栏 */
.sidebar {
  width: 260px;
  background: white;
  border-right: 1px solid #e9ecef;
  overflow-y: auto;
  padding: 24px 0;
}

.category-title {
  font-size: 18px;
  font-weight: 600;
  padding: 0 20px 16px;
  color: #1e293b;
  border-bottom: 1px solid #eef2f6;
  margin-bottom: 12px;
}

.category-list {
  list-style: none;
}

.category-list li {
  padding: 10px 20px;
  margin: 4px 8px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #334155;
  transition: all 0.2s;
}

.category-list li:hover {
  background: #f1f5f9;
  color: #0f172a;
}

.category-list li.active {
  background: #eef2ff;
  color: #3b82f6;
}

/* 主区域 */
.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 20px 28px;
}

.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
}

.search-bar input {
  flex: 1;
  padding: 10px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 40px;
  font-size: 14px;
  background: white;
  outline: none;
  transition: 0.2s;
}

.search-bar input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.1);
}

.search-bar button {
  background: #3b82f6;
  border: none;
  padding: 0 24px;
  border-radius: 40px;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.search-bar button:hover {
  background: #2563eb;
}

/* 图标网格：使用 auto-fill 和 minmax，高度由内容撑开，不会拉伸 */
.icon-grid {
  flex: 1;
  overflow-y: auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 20px;
  align-content: start;  /* 防止内容不足时拉伸 */
  padding: 4px 2px 20px;
}

.icon-card {
  background: white;
  border-radius: 20px;
  padding: 18px 8px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  border: 1px solid #edf2f7;
}

.icon-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 20px -12px rgba(0,0,0,0.15);
  border-color: #cbd5e1;
}

.icon-display {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 56px;
  margin-bottom: 12px;
}

.icon-name {
  font-size: 12px;
  color: #334155;
  text-align: center;
  word-break: break-word;
  max-width: 100%;
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(3px);
}

.modal-container {
  background: white;
  border-radius: 32px;
  width: 720px;
  max-width: 90vw;
  display: flex;
  padding: 28px;
  gap: 28px;
  position: relative;
  box-shadow: 0 25px 40px rgba(0,0,0,0.2);
}

.modal-left {
  background: #f8fafc;
  border-radius: 28px;
  width: 160px;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.modal-right {
  flex: 1;
}

.modal-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #0f172a;
}

.modal-code {
  background: #f1f5f9;
  padding: 12px 16px;
  border-radius: 16px;
  overflow-x: auto;
  margin: 16px 0;
}

.modal-code pre {
  margin: 0;
  font-family: 'Menlo', monospace;
  font-size: 13px;
  color: #1e293b;
}

.modal-buttons {
  display: flex;
  gap: 12px;
  margin-top: 16px;
}

.modal-buttons button {
  background: white;
  border: 1px solid #cbd5e1;
  padding: 8px 18px;
  border-radius: 40px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.modal-buttons button:hover {
  background: #f1f5f9;
  border-color: #94a3b8;
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 24px;
  background: none;
  border: none;
  font-size: 28px;
  cursor: pointer;
  color: #64748b;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 40px;
}

.modal-close:hover {
  background: #f1f5f9;
  color: #0f172a;
}
</style>
```



## 6 开发调试

如果你想本地开发或贡献图标：

```bash
git clone https://gitee.com/candysweet-cdt/cadt-icons.git
cd cadt-icons
npm install
# 将 SVG 放入 icons/ 目录（英文命名）
npm run generate   # 生成 Vue 组件
npm run build      # 打包
npm link           # 本地链接（供测试项目使用）
```



## 7 License

[MIT](./LICENSE)

------

## 8 鸣谢

- 原始图标资源的设计者（billibili@[Nieobie](https://space.bilibili.com/3493118095657529)）
- Vue 3 和 Vite 团队提供的优秀工具链

------

如果遇到任何问题，欢迎提交 [Issue](https://gitee.com/candysweet-cdt/cadt-icons/issues) 或 Pull Request。
