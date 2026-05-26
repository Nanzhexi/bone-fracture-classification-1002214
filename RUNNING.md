# 运行说明

本文档用于说明如何运行本项目代码。本项目是根据
`최완석_1002214.ipynb` 整理生成的静态网页项目，主要用于展示骨折
10 类分类实验的模型配置、训练流程、评估指标和输出文件结构。

## 一、项目文件说明

解压代码包后，主要文件如下：

```text
index.html                  网页入口文件
styles.css                  网页样式文件
script.js                   网页交互脚本
assets/radiology-hero.png   网页首页图片资源
README.md                   项目简要说明
RUNNING.md                  本运行说明文档
최완석_1002214.ipynb     原始 Colab / Jupyter Notebook 文件
```

## 二、直接查看线上网页

如果只是查看最终网页效果，可以直接打开：

```text
https://nanzhexi.github.io/bone-fracture-classification-1002214/
```

打开后可以看到项目首页、实验配置、训练流程、预期输出文件和核心代码片段。

## 三、本地运行网页

本项目是纯静态网页，不需要安装复杂依赖。

### 方法 1：直接打开 HTML 文件

1. 解压代码包。
2. 进入解压后的项目文件夹。
3. 双击 `index.html`。
4. 浏览器会直接打开网页。

这种方式最简单，适合只查看页面内容。

### 方法 2：使用本地服务器运行

如果希望模拟网站访问方式，可以使用 Python 启动本地服务器。

1. 打开命令行或 PowerShell。
2. 进入项目文件夹，例如：

```powershell
cd D:\__easyHelper__\dai\889
```

3. 执行：

```powershell
python -m http.server 8890
```

4. 在浏览器中打开：

```text
http://127.0.0.1:8890/
```

如果 `8890` 端口被占用，可以换成其他端口，例如：

```powershell
python -m http.server 8080
```

然后打开：

```text
http://127.0.0.1:8080/
```

## 四、重新发布到 GitHub Pages

如果需要把代码发布到自己的 GitHub 仓库，可以按下面步骤操作。

### 1. 创建 GitHub 仓库

1. 登录 GitHub。
2. 点击右上角 `+`，选择 `New repository`。
3. 填写仓库名，例如：

```text
bone-fracture-classification
```

4. 选择 `Public`。
5. 创建仓库。

### 2. 上传代码

在项目文件夹中执行：

```powershell
git init
git add .
git commit -m "Upload static webpage"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

如果项目已经有 Git 记录，只需要设置远程仓库并推送：

```powershell
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

### 3. 开启 GitHub Pages

1. 打开 GitHub 仓库页面。
2. 进入 `Settings`。
3. 左侧选择 `Pages`。
4. 在 `Build and deployment` 中选择：

```text
Source: Deploy from a branch
Branch: main
Folder: / (root)
```

5. 点击 `Save`。
6. 等待一会儿，GitHub 会生成网页访问地址。

网页地址通常类似：

```text
https://你的用户名.github.io/你的仓库名/
```

## 五、运行原始 Notebook

如果需要重新运行原始实验代码，可以打开：

```text
최완석_1002214.ipynb
```

建议使用 Google Colab 运行，因为 notebook 中包含 Google Drive 路径和深度学习训练代码。

运行前需要注意：

1. 数据集路径需要根据自己的 Google Drive 目录修改。
2. 需要安装 PyTorch、torchvision、timm、scikit-learn、seaborn 等依赖。
3. 如果使用 Grad-CAM，需要安装可用的 Grad-CAM 包。
4. 训练过程需要 GPU，建议在 Colab 中选择 GPU 运行环境。
5. Notebook 输出的真实指标需要等训练完成后再生成，本网页没有伪造实验结果。

## 六、常见问题

### 1. 网页图片不显示

确认 `assets/radiology-hero.png` 文件是否存在，并且文件夹结构没有被改动。

正确结构应为：

```text
index.html
assets/radiology-hero.png
```

### 2. 双击 HTML 后页面样式不正常

确认 `styles.css` 和 `script.js` 与 `index.html` 在同一目录下。

### 3. GitHub Pages 打开是 404

可能原因：

1. Pages 还没有构建完成，等待 1 到 3 分钟后刷新。
2. Pages 设置不是 `main / root`。
3. 仓库不是公开仓库。
4. 访问链接中的用户名或仓库名写错。

### 4. GitHub Actions 失败是否影响网页

本项目不依赖 GitHub Actions。只要 GitHub Pages 设置为从 `main` 分支的
`/ (root)` 目录发布，网页就可以正常访问。

## 七、项目运行结果

当前已发布的网页地址为：

```text
https://nanzhexi.github.io/bone-fracture-classification-1002214/
```

当前 GitHub 仓库地址为：

```text
https://github.com/Nanzhexi/bone-fracture-classification-1002214
```
