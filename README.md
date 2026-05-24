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

| 中文名    | 组件type           | 组件名            |
| :-------- | :----------------- | :---------------- |
| 上锁      | lock               | Lock              |
| 不可见    | invisible          | Invisible         |
| 休息      | rest               | Rest              |
| 保存      | save               | Save              |
| 信息      | info               | Info              |
| 删除用户  | user_delete        | UserDelete        |
| 刷新      | refresh            | Refresh           |
| 加载2     | loading2           | Loading2          |
| 加载3     | loading3           | Loading3          |
| 加载4     | loading4           | Loading4          |
| 加载5     | loading5           | Loading5          |
| 加载      | loading            | Loading           |
| 叉号      | close              | Close             |
| 双感叹号  | double_exclamation | DoubleExclamation |
| 可见      | visible            | Visible           |
| 向右旋转  | rotate_right       | RotateRight       |
| 向左旋转  | rotate_left        | RotateLeft        |
| 圆圈      | circle             | Circle            |
| 对勾      | check              | Check             |
| 展开2     | expand2            | Expand2           |
| 展开3     | expand3            | Expand3           |
| 展开4     | expand4            | Expand4           |
| 展开      | expand             | Expand            |
| 开关      | toggle             | Toggle            |
| 开关关闭  | toggle_off         | ToggleOff         |
| 开关开启  | toggle_on          | ToggleOn          |
| 感叹号    | exclamation        | Exclamation       |
| 提醒用户  | user_alert         | UserAlert         |
| 搜索      | search             | Search            |
| 放大      | zoom_in            | ZoomIn            |
| 朋友      | friend             | Friend            |
| 浅色模式2 | light_mode2        | LightMode2        |
| 浅色模式  | light_mode         | LightMode         |
| 深色模式2 | dark_mode2         | DarkMode2         |
| 深色模式  | dark_mode          | DarkMode          |
| 添加用户  | user_add           | UserAdd           |
| 滑块      | slider             | Slider            |
| 用户      | user               | User              |
| 用户列表  | user_list          | UserList          |
| 用户头像2 | avatar2            | Avatar2           |
| 用户头像  | avatar             | Avatar            |
| 用户界面  | user_interface     | UserInterface     |
| 用户组    | group              | Group             |
| 禁止      | forbidden          | Forbidden         |
| 移除用户  | user_remove        | UserRemove        |
| 缩小      | zoom_out           | ZoomOut           |
| 网格2     | grid2              | Grid2             |
| 网格3     | grid3              | Grid3             |
| 网格4     | grid4              | Grid4             |
| 网格5     | grid5              | Grid5             |
| 网格6     | grid6              | Grid6             |
| 网格7     | grid7              | Grid7             |
| 网格      | grid               | Grid              |
| 网格添加  | grid_add           | GridAdd           |
| 菜单2     | menu2              | Menu1             |
| 菜单3     | menu3              | Menu2             |
| 菜单4     | menu4              | Menu3             |
| 菜单5     | menu5              | Menu4             |
| 菜单6     | menu6              | Menu5             |
| 菜单7     | menu7              | Menu6             |
| 菜单      | menu               | Menu              |
| 菜单打开  | menu_open          | MenuOpen          |
| 菜单添加  | menu_add           | MenuAdd           |
| 解锁      | unlock             | Unlock            |
| 设置2     | settings2          | Settings2         |
| 设置      | settings           | Settings          |
| 调整      | adjust             | Adjust            |
| 还原2     | undo2              | Undo2             |
| 还原3     | undo3              | Undo3             |
| 还原4     | undo4              | Undo4             |
| 还原      | undo               | Undo              |
| 进度条    | progress_bar       | ProgressBar       |
| 问号      | question           | Question          |
| 验证用户  | user_verify        | UserVerify        |

------

#### （2）媒体与科技

| 中文名     | 组件type       | 组件名        |
| :--------- | :------------- | :------------ |
| 上一个     | previous       | Previous      |
| 上一帧     | prev_frame     | PrevFrame     |
| 上传       | upload         | Upload        |
| 下一个     | next           | Next          |
| 下一帧     | next_frame     | NextFrame     |
| 下载       | download       | Download      |
| 主机       | host           | Host          |
| 书签       | bookmark       | Bookmark      |
| 二维码     | qrcode         | Qrcode        |
| 云端上传   | cloud_upload   | CloudUpload   |
| 云端下载   | cloud_download | CloudDownload |
| 互联网     | internet       | Internet      |
| 代码       | code           | Code          |
| 代码错误   | code_error     | CodeError     |
| 位置       | location       | Location      |
| 保护       | protect        | Protect       |
| 信用卡     | credit_card    | CreditCard    |
| 停止       | stop           | Stop          |
| 储存卡     | sd_card        | SdCard        |
| 分享2      | share2         | Share2        |
| 分享       | share          | Share         |
| 图像       | image          | Image         |
| 地球       | earth          | Earth         |
| 垃圾桶     | trash          | Trash         |
| 头戴式耳机 | headphones     | Headphones    |
| 导入       | import         | Import        |
| 导出       | export         | Export        |
| 平板       | tablet         | Tablet        |
| 录像       | video_recorder | VideoRecorder |
| 录制       | record         | Record        |
| 快进       | fast_forward   | FastForward   |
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
| 无音乐2    | no_music2      | NoMusic2      |
| 无音乐     | no_music       | NoMusic       |
| 日历       | calendar       | Calendar      |
| 时间       | time           | Time          |
| 显示器     | monitor        | Monitor       |
| 暂停       | pause          | Pause         |
| 最后一帧   | last_frame     | LastFrame     |
| 标签       | tag            | Tag           |
| 消息2      | message2       | Message2      |
| 消息       | message        | Message       |
| 游戏手柄   | gamepad        | Gamepad       |
| 灯光       | light          | Light         |
| 点赞       | like           | Like          |
| 点踩       | dislike        | Dislike       |
| 电影       | movie          | Movie         |
| 电池正     | battery_plus   | BatteryPlus   |
| 电池负     | battery_minus  | BatteryMinus  |
| 电源开关   | power          | Power         |
| 电话       | phone          | Phone         |
| 直播2      | live2          | Live2         |
| 直播       | live           | Live          |
| 相机       | camera_alt     | CameraAlt     |
| 移动数据   | mobile_data    | MobileData    |
| 笔记本     | laptop         | Laptop        |
| 老电视     | old_tv         | OldTv         |
| 芯片       | chip           | Chip          |
| 蓝牙       | bluetooth      | Bluetooth     |
| 视频       | video          | Video         |
| 起始帧     | first_frame    | FirstFrame    |
| 连接       | connection     | Connection    |
| 通知       | notification   | Notification  |
| 邮件       | mail           | Mail          |
| 链接       | link           | Link          |
| 键盘       | keyboard       | Keyboard      |
| 闪存盘     | usb_drive      | UsbDrive      |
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

| 中文名        | 组件type                 | 组件名                 |
| :------------ | :----------------------- | :--------------------- |
| 上对齐2       | align_top2               | AlignTop2              |
| 上对齐        | align_top                | AlignTop               |
| 下划线        | underline                | Underline              |
| 下对齐2       | align_bottom2            | AlignBottom2           |
| 下对齐        | align_bottom             | AlignBottom            |
| 光标不可用2   | cursor_not_allowed2      | CursorNotAllowed2      |
| 光标不可用    | cursor_not_allowed       | CursorNotAllowed       |
| 光标候选      | cursor_candidate         | CursorCandidate        |
| 光标加载2     | cursor_loading2          | CursorLoading2         |
| 光标加载      | cursor_loading           | CursorLoading          |
| 光标垂直调整  | cursor_ns_resize         | CursorNsResize         |
| 光标对角调整2 | cursor_nwse_resize       | CursorNwseResize       |
| 光标对角调整  | cursor_nesw_resize       | CursorNeswResize       |
| 光标帮助2     | cursor_help2             | CursorHelp2            |
| 光标帮助      | cursor_help              | CursorHelp             |
| 光标忙2       | cursor_wait2             | CursorWait2            |
| 光标忙3       | cursor_wait3             | CursorWait3            |
| 光标忙        | cursor_wait              | CursorWait             |
| 光标手写      | cursor_pointer           | CursorPointer          |
| 光标文本选择  | cursor_text              | CursorText             |
| 光标正常2     | cursor_default2          | CursorDefault2         |
| 光标正常      | cursor_default           | CursorDefault          |
| 光标水平调整  | cursor_ew_resize         | CursorEwResize         |
| 光标移动      | cursor_move              | CursorMove             |
| 光标精准选择  | cursor_crosshair         | CursorCrosshair        |
| 光标链接选择  | cursor_pointer_link      | CursorPointerLink      |
| 分割          | split                    | Split                  |
| 删除线        | strikethrough            | Strikethrough          |
| 取色器        | color_picker             | ColorPicker            |
| 右对齐2       | align_right2             | AlignRight2            |
| 右对齐        | align_right              | AlignRight             |
| 垂直居中2     | align_center_vertical2   | AlignCenterVertical2   |
| 垂直居中      | align_center_vertical    | AlignCenterVertical    |
| 填充          | fill                     | Fill                   |
| 复制          | copy                     | Copy                   |
| 字体2         | font2                    | Font2                  |
| 字体          | font                     | Font                   |
| 左对齐2       | align_left2              | AlignLeft2             |
| 左对齐        | align_left               | AlignLeft              |
| 撤销          | undo_action              | UndoAction             |
| 文本          | text                     | Text                   |
| 斜体          | italic                   | Italic                 |
| 框架          | frame                    | Frame                  |
| 橡皮          | eraser                   | Eraser                 |
| 水平居中2     | align_center_horizontal2 | AlignCenterHorizontal2 |
| 水平居中      | align_center_horizontal  | AlignCenterHorizontal  |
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

| 中文名       | 组件type              | 组件名              |
| :----------- | :-------------------- | :------------------ |
| 123          | number_123            | Number123           |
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
| 七角星       | seven_pointed_star    | SevenPointedStar    |
| 七边形       | heptagon              | Heptagon            |
| 三           | three                 | Three               |
| 三角形       | triangle              | Triangle            |
| 三角星       | three_pointed_star    | ThreePointedStar    |
| 上箭头2      | arrow_up2             | ArrowUp2            |
| 上箭头3      | arrow_up3             | ArrowUp3            |
| 上箭头       | arrow_up              | ArrowUp             |
| 下箭头2      | arrow_down2           | ArrowDown2          |
| 下箭头3      | arrow_down3           | ArrowDown3          |
| 下箭头       | arrow_down            | ArrowDown           |
| 不等于       | not_equal             | NotEqual            |
| 乘号2        | multiply2             | Multiply2           |
| 乘号3        | multiply3             | Multiply3           |
| 乘号         | multiply              | Multiply            |
| 九           | nine                  | Nine                |
| 二           | two                   | Two                 |
| 五           | five                  | Five                |
| 五角星       | five_pointed_star     | FivePointedStar     |
| 五边形       | pentagon              | Pentagon            |
| 人民币或日元 | cny_symbol            | CnySymbol           |
| 元           | yuan                  | Yuan                |
| 八           | eight                 | Eight               |
| 六           | six                   | Six                 |
| 六角星       | six_pointed_star      | SixPointedStar      |
| 六边形       | hexagon               | Hexagon             |
| 円           | yen                   | Yen                 |
| 减号         | minus                 | Minus               |
| 函数         | function              | Function            |
| 加号         | plus                  | Plus                |
| 半圆         | semicircle            | Semicircle          |
| 卢布         | ruble                 | Ruble               |
| 卢比         | rupee                 | Rupee               |
| 右箭头2      | arrow_right2          | ArrowRight2         |
| 右箭头3      | arrow_right3          | ArrowRight3         |
| 右箭头       | arrow_right           | ArrowRight          |
| 四           | four                  | Four                |
| 四分之一圆   | quarter_circle        | QuarterCircle       |
| 四分之三圆   | three_quarter_circle  | ThreeQuarterCircle  |
| 四角星       | four_pointed_star     | FourPointedStar     |
| 四边形       | quadrilateral         | Quadrilateral       |
| 圆形         | circle_shape          | CircleShape         |
| 大于号       | greater_than          | GreaterThan         |
| 大于等于     | greater_than_or_equal | GreaterThanOrEqual  |
| 奈拉         | naira                 | Naira               |
| 小于号       | less_than             | LessThan            |
| 小于等于     | less_than_or_equal    | LessThanOrEqual     |
| 左箭头2      | arrow_left2           | ArrowLeft2          |
| 左箭头3      | arrow_left3           | ArrowLeft3          |
| 左箭头       | arrow_left            | ArrowLeft           |
| 带派         | dollar_alt            | DollarAlt           |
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
| 直角梯形     | right_trapezoid       | RightTrapezoid      |
| 等号         | equals                | Equals              |
| 等边三角形   | equilateral_triangle  | EquilateralTriangle |
| 约等于       | approx_equal          | ApproxEqual         |
| 线性         | linear                | Linear              |
| 缓入         | ease_in               | EaseIn              |
| 缓入出       | ease_in_out           | EaseInOut           |
| 缓出         | ease_out              | EaseOut             |
| 美元2        | dollar2               | Dollar2             |
| 美元         | dollar                | Dollar              |
| 胶囊         | capsule               | Capsule             |
| 英镑         | pound                 | Pound               |
| 菱形         | diamond               | Diamond             |
| 表情2        | emoji2                | Emoji2              |
| 表情3        | emoji3                | Emoji3              |
| 表情4        | emoji4                | Emoji4              |
| 表情5        | emoji5                | Emoji5              |
| 表情6        | emoji6                | Emoji6              |
| 表情7        | emoji7                | Emoji7              |
| 表情8        | emoji8                | Emoji8              |
| 表情9        | emoji9                | Emoji9              |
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
| 表情         | emoji                 | Emoji               |
| 里拉         | lira                  | Lira                |
| 钝角三角形   | obtuse_triangle       | ObtuseTriangle      |
| 锐角三角形   | acute_triangle        | AcuteTriangle       |
| 长方形       | rectangle             | Rectangle           |
| 除号2        | divide2               | Divide2             |
| 除号         | divide                | Divide              |
| 零           | zero                  | Zero                |
| 韩元         | won                   | Won                 |

------

#### （5）游戏

| 中文名      | 组件type     | 组件名      |
| :---------- | :----------- | :---------- |
| 一倍        | x1           | X1          |
| 万圣节      | halloween    | Halloween   |
| 三倍        | x3           | X3          |
| 两倍        | x2           | X2          |
| 俄罗斯方块I | tetromino_i  | TetrominoI  |
| 俄罗斯方块J | tetromino_j  | TetrominoJ  |
| 俄罗斯方块L | tetromino_l  | TetrominoL  |
| 俄罗斯方块O | tetromino_o  | TetrominoO  |
| 俄罗斯方块S | tetromino_s  | TetrominoS  |
| 俄罗斯方块T | tetromino_t  | TetrominoT  |
| 俄罗斯方块Z | tetromino_z  | TetrominoZ  |
| 六面骰子2   | dice2        | Dice2       |
| 六面骰子3   | dice3        | Dice3       |
| 六面骰子4   | dice4        | Dice4       |
| 六面骰子5   | dice5        | Dice5       |
| 六面骰子6   | dice6        | Dice6       |
| 六面骰子    | dice         | Dice        |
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
| 拼图2       | puzzle2      | Puzzle2     |
| 拼图3       | puzzle3      | Puzzle3     |
| 拼图4       | puzzle4      | Puzzle4     |
| 拼图5       | puzzle5      | Puzzle5     |
| 拼图6       | puzzle6      | Puzzle6     |
| 拼图7       | puzzle7      | Puzzle7     |
| 拼图8       | puzzle8      | Puzzle8     |
| 拼图9       | puzzle9      | Puzzle9     |
| 拼图10      | puzzle10     | Puzzle10    |
| 拼图11      | puzzle11     | Puzzle11    |
| 拼图12      | puzzle12     | Puzzle12    |
| 拼图        | puzzle       | Puzzle      |
| 排行        | leaderboard  | Leaderboard |
| 方块        | block        | Block       |
| 方块卡      | diamond_card | DiamondCard |
| 村庄        | village      | Village     |
| 梅花        | club         | Club        |
| 梅花卡      | club_card    | ClubCard    |
| 死亡        | death        | Death       |
| 爱心        | heart        | Heart       |
| 男性        | male         | Male        |
| 等级        | level        | Level       |
| 红心        | heart_suit   | HeartSuit   |
| 红心卡      | heart_card   | HeartCard   |
| 经验        | xp           | Xp          |
| 耐力        | stamina      | Stamina     |
| 角色        | character    | Character   |
| 银行        | bank         | Bank        |
| 随机骰子    | random_dice  | RandomDice  |
| 首领        | boss         | Boss        |
| 骰子2       | dice2_1      | Dice21      |
| 骰子3       | dice3_1      | Dice31      |
| 骰子4       | dice4_1      | Dice41      |
| 骰子5       | dice5_1      | Dice51      |
| 骰子6       | dice6_1      | Dice61      |
| 骰子        | dice_1       | Dice1       |
| 骰子一对    | dice_pair    | DicePair    |
| 骷髅头      | skull        | Skull       |
| 鬼魂        | ghost        | Ghost       |
| 黑桃        | spade        | Spade       |
| 黑桃卡      | spade_card   | SpadeCard   |

------

#### （6）物品

| 中文名   | 组件type     | 组件名      |
| :------- | :----------- | :---------- |
| 三叉戟   | trident      | Trident     |
| 书       | book         | Book        |
| 元宝     | gold_ingot   | GoldIngot   |
| 刀2      | knife2       | Knife2      |
| 刀       | knife        | Knife       |
| 剑       | sword        | Sword       |
| 剪刀     | scissors     | Scissors    |
| 匕首     | dagger       | Dagger      |
| 医疗箱   | medkit       | Medkit      |
| 单只靴子 | boot_single  | BootSingle  |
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
| 水晶球   | crystal_ball | CrystalBall |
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
| 箭矢     | arrow_ammo   | ArrowAmmo   |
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
| 钓鱼竿   | fishing_rod  | FishingRod  |
| 钥匙     | key          | Key         |
| 钻石     | diamond_1    | Diamond1    |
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

| 中文名    | 组件type          | 组件名           |
| :-------- | :---------------- | :--------------- |
| 一杯水    | cup_of_water      | CupOfWater       |
| 一瓶水    | water_bottle      | WaterBottle      |
| 云        | cloud             | Cloud            |
| 仙人掌    | cactus            | Cactus           |
| 动物      | animal            | Animal           |
| 四叶草    | four_leaf_clover  | FourLeafClover   |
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
| 温度上升2 | temperature_up2   | TemperatureUp2   |
| 温度上升  | temperature_up    | TemperatureUp    |
| 温度下降2 | temperature_down2 | TemperatureDown2 |
| 温度下降  | temperature_down  | TemperatureDown  |
| 火        | fire              | Fire             |
| 火腿2     | ham2              | Ham2             |
| 火腿      | ham               | Ham              |
| 熟肉      | cooked_meat       | CookedMeat       |
| 牛        | cow               | Cow              |
| 狐狸      | fox               | Fox              |
| 狗        | dog               | Dog              |
| 狼        | wolf              | Wolf             |
| 猪        | pig               | Pig              |
| 猫        | cat               | Cat              |
| 石头      | stone             | Stone            |
| 竹子      | bamboo            | Bamboo           |
| 竹笋      | bamboo_shoot      | BambooShoot      |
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
