---
title: Minecraft开服实况·软件的处理
date: 2024-01-28 12:00:00
updated: 2024-02-19 12:00:00
tags: [Minecraft, 开服, DIY]
categories: [DIY]
cover: https://s2.loli.net/2024/02/19/UTrK9eog8FOcLWx.png
---

> 本文写于 2024 年初，是旧博客「叶叶岛」的存档，2027 年博客重建时迁移至此。

# 操作系统
## Windows server
操作简单，但因为没有刷好系统盘和考虑到配置问题，没有选用
## Linux server
### 操作流程
1. 在Linux 乌班图官网下载最新的服务器镜像，使用rufus软件刷好U盘
2. 在服务器装上U盘，进入BIOS选择U盘启动
3. 参照[乌班图服务器系统搭建](https://www.bilibili.com/video/BV1Ci4y1u74N/?spm_id_from=333.999.0.0)视频进行系统的搭建
	注意要点有：
	1. 选择国内镜像下载源
	2. 一定勾选SHH服务，方便远程
	3. 系统推荐应用建议后面自行安装
	其他默认enter就好
4. 系统搭建完成，在同一局域网进入Xshell进行远程操作
	具体操作如图
	<img src="/images/blog/minecraft-server/mc-8.png" alt="1">
	* 名称随便
	* 协议SSH
	* 主机输入服务器本地IP地址（需在路由器后台对服务器ip进行固定，方便局域网内访问）
5. 安装宝塔面板（该步骤可以省略，只是宝塔面板方便新手部署）
	1. 在宝塔官网找到Linux安装脚本,输入终端。
		>wget -O install.sh https://download.bt.cn/install/install-ubuntu_6.0.sh && sudo bash install.sh ed8484bec
	2. 等待安装完毕，跳出该界面，根据提示可进入宝塔后台 <img src="/images/blog/minecraft-server/mc-9.png" alt="1">

6. 参照[视频](https://www.bilibili.com/video/BV18A411e78d/?spm_id_from=333.1007.top_right_bar_window_custom_collection.content.click&vd_source=4f39fe3c0aa5a37d7c352a6642f66da0)安装java相关组件
	1. >sudo apt update
	2. >sudo apt install -y openjdk-8-jre
		但只这样还是不够的，在运行服务端会报java的错，
		因此。还需参照[网站1](https://www.mcbedev.net/2021/11/linuxminecraft-javaforge.html)和[网站2](https://zhidao.baidu.com/question/262059006101736125.html)安装
	3. >java -version和javac -version
		如果javac -version出现了以下界面
		<img src="/images/blog/minecraft-server/mc-1.png" alt="1">
		说明你还没有安装，请按它的提示安装

7. 安装完毕后，去[MCSM官网](https://mcsmanager.com/) 安装面板
	1. 在终端执行
	> sudo wget -qO- https://gitee.com/mcsmanager/script/raw/master/setup_cn.sh | bash
	2. 安装完毕，直到出现该页面
		<img src="/images/blog/minecraft-server/mc-2.png" alt="1">
	3. 去Xshell或宝塔放行23333和24444端口后，输入该界面提示网址，注册，进入后台。

8. 用MCSM开BC端群组服
	1. 应用实例创建实例
	2. BC端（母服）选择单个服务器核心文件（BungeeCord.jar），其他若有整合包的服务器（子服）选择整合包开服，如想看具体细节，请B站搜索MCSM教程。
	3. 实例成功启动后需更改母服和子服配置，参考[视频](https://www.bilibili.com/video/BV1st411T7Zj/?spm_id_from=333.1007.top_right_bar_window_custom_collec)
		1. BC端（母服）
			文件管理中
			*config.yml*文件更改
				首次设置：
				*ip_forward*: true(**BC生效一定要开启的选项**)
				*query_port*: 25565
				*host*: 0.0.0.0:25565
				*force_default_server*: true
				*online_mode*：随意
				每次添加子服都要做的设置：
				*servers*里面复制子服设置，对齐，并修改
				localhost:端口
		1. 子服（**每次添加子服都要做的设置**）
			文件管理中
			*server.properties*文件更改两个25565端口为你能记住的端口（因为25565被母服征用了）
			*spigot.yml*文件（如果你是spigot核心开的服的话）设置允许bc端
	4. 配置好母子服后进入mc输入服务器本地ip进行测试。
9. 把服务器投射在公网上
	1. 有*公网ip*最好，就算是动态公网也能使用ddns-go进行动态域名解析直接投射到公网上面，可惜现在大部分人包括我都没有（哈哈）。
	2. *内网穿透*，根据Cpolar等内网穿透软件他们官网的操作文档进行下载，可以使用，但终究还是大锅饭的带宽，选择服务商又很耗费精力。可以临时使用，选择靠谱的供应商也可以充值会员。
	3. *Frp穿透*，其实本质也是内网穿透，不过是个人云服务器搭建，能独享整一个带宽。正好手里有阿里云的学生服务器空闲，再加上阿里域名能够方便地映射上去，就选择了这个模式。
		1. 云服务器重置乌班图系统。
		2. 参照步骤5，进行宝塔面板的安装（依旧是方便文件管理,Xshell和Xftp都行）。
		3. 放行7000的端口，这个是frp穿透的端口(注意，物理机本地端口放行就可以，云服务器除了在终端开启，还需要在安全组放行7000端口)。
		4. 去[frp穿透软件下载地址](https://github.com/fatedier/frp/releases) 下载对应版本的软件。（如果windows打开不了GitHub，可以去网络设置→更改适配器选项→点开你连接的网络→属性→找到ipv4设置 <img src="/images/blog/minecraft-server/mc-3.png" alt="1"> 应用即可，或者用其他手段也行，八仙过海，各显神通。）
		5. 下载下来的软件，云服务器，也就是做frp穿透的服务器，和本地物理机都要使用它。去把它保存在一个容易找到的目录下，我选择了/usr/local/frp目录。并解压。
		6. 如果你跟我一样，是v0.53.2的软件，解压后的文件应该包含 <img src="/images/blog/minecraft-server/mc-4.png" alt="1"> 在frp服务器保留*frps*,*frps.toml*,*LICENSE* 三个文件；在本地服务器保留*frpc*,*frpc.toml*,*LICENSE*文件。如果你跟我不一样，请参照该[视频1](https://www.bilibili.com/video/BV133411L7M3/?spm_id_from=333.1007.top_right_bar_window_history.conte) 和  [视频2](https://www.bilibili.com/video/BV1Xg4y1Q7Ud/?spm_id_from=333.1007.top_right_bar_window_history.conte) 进行操作。
		7. 在frp服务器终端切换到你软件的目录，以我的为例，输入*cd /usr/local/frp/frp_0.53.2_linux_amd64*后输入 *./frps -c ./frps.toml*（注意，稍老的软件该后缀可能是ini，注意修改命令）回车。看到 <img src="/images/blog/minecraft-server/mc-5.png" alt="1"> 说明成功启动。
		8. 在本地物理机服务器，打开*frpc.toml*,修改server_addr=*frp穿透服务器公网ip*，local ip=*物理机服务器内网ip*，local_port=*25565*后保存。
		9. 同样地，在本地服务器终端切换到你库的目录，以我的为例，输入*cd /usr/local/frp/frp_0.53.2_linux_amd64*后输入 *./frpc -c ./frpc.toml*,看到success说明成功。
		10. 其实现在就可以通过frp服务器的公网ip进入服务器了，**但是**如果现在关掉frp服务器和本地服务器任意一个终端，其连接都会断开，因此，我们还需要给两台机器配置开机自启frp服务。
		11. 去两台机器的根目录/etc找到*rc.local*文件。
		12. 如果不存在，恭喜你和我一样是新版本的乌班图，它跑到/etc/systemd/system去了，没有关系，可以参照该[文章](https://www.jianshu.com/p/c80047e38159)。
			1. sudo vim /etc/systemd/system/rc-local.service
			2. 在文件里面插入 <img src="/images/blog/minecraft-server/mc-6.png" alt="1">
			3. sudo systemctl enable rc-local.service
			4. sudo vim /etc/rc.local
			5. 在文件中插入 <img src="/images/blog/minecraft-server/mc-7.png" alt="1">

		13. *rc.local*文件里面开机启动的命令*frp端*为为/usr/local/frp/frp_0.53.2_linux_amd64*你软件的路径*/frps -c /usr/local/frp/frp_0.53.2_linux_amd64*你软件的路径*/frps.toml*依旧注意后缀* &
		14. *本地端*为/usr/local/frp/frp_0.53.2_linux_amd64*你软件的路径*/frpc -c /usr/local/frp/frp_0.53.2_linux_amd64*你软件的路径*/frpc.toml*依旧注意后缀* &后保存。
		16. *sudo chmod +x /etc/rc.local*赋予该文件权限。
		17. sudo systemctl start rc-local.service
		18. sudo systemctl status rc-local.service 显示active就算成功。
		19. 重启后，再重启MC服务器，能连接上frp服务器公网ip就算配置完成。
		20. 再在阿里云把域名映射到公网IP，就能通过自定的域名进入游戏了。
10. 开始游玩。