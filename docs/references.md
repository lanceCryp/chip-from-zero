---
title: 参考资料与核验说明
description: 芯片教程使用的教材、标准、官方工艺资料和阅读建议。
---

# 参考资料与核验说明

本教程把基础原理与前沿信息分开维护。基础部分依据通行的数字逻辑、计算机组成和半导体知识体系；前沿部分优先引用标准组织和厂商官方资料，并注明信息状态。

**前沿资料核验日期：2026-11-30。** 厂商路线图会调整，量产状态应以最新官方披露和实际产品为准。

## 基础教材与开放课程

- David A. Patterson、John L. Hennessy，《计算机组成与设计》：理解指令集、数据通路、流水线、存储层次和并行计算。
- John L. Hennessy、David A. Patterson，《计算机体系结构：量化研究方法》：理解性能评价与体系结构取舍。
- M. Morris Mano，《数字逻辑与计算机设计》：补充逻辑门、组合电路和时序电路基础。
- Nand2Tetris：从逻辑门逐步构建计算机的项目式课程，适合配合第1～8章。
- RISC-V International 公开规范：用于研究开放指令集及其模块化扩展方式。

## 工艺与器件官方资料

- [台积电先进逻辑制程技术](https://www.tsmc.com/chinese/dedicatedFoundry/technology/logic/l_2nm)：N2、A16等技术的官方说明；官方页面披露N2于2025年第四季度开始量产。
- [Intel Foundry：2026 VLSI制程进展](https://www.intel.com/content/www/us/en/newsroom/news/corporate/intel-foundry-details-process-milestones-future-innovation-at-vlsi-symposium.html)：18A生产状态、18A-P风险试产，以及GAA、背面供电和CFET研究进展。
- [imec：CFET器件路线图与集成模块](https://www.imec-int.com/en/articles/advancing-cfet-based-device-roadmap-novel-integration-modules-and-standard-cell)：CFET结构、工艺模块及设计技术协同优化研究。
- [ASML：EUV与High-NA EUV技术](https://www.asml.com/en/technology)：光刻原理与设备技术的入门资料。

## 存储、互连与封装标准

- [JEDEC：HBM4标准发布公告](https://www.jedec.org/news/pressreleases/jedec%C2%AE-and-industry-leaders-collaborate-release-jesd270-4-hbm4-standard-advancing)：JESD270-4的2048位接口、最高8Gb/s、2TB/s带宽、通道与堆叠配置说明。
- [UCIe Consortium：UCIe 3.0规范](https://www.uciexpress.org/_files/ugd/8dc731_ae67289d0ec646cdba5c1aee245538b3.pdf)：裸片互连的数据速率、管理能力和设计目标。
- [CXL Consortium](https://computeexpresslink.org/)：CXL协议、内存扩展和资源共享资料。
- [PCI-SIG](https://pcisig.com/)：PCI Express规范与生态资料。

## 指令集与软件生态

- [RISC-V International](https://riscv.org/)：开放指令集标准、扩展和生态信息。
- [Arm Architecture](https://www.arm.com/architecture)：Arm指令集、系统架构和开发资料。
- [Intel Software Developer Manuals](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html)：x86处理器的指令与系统编程资料。
- [LLVM Documentation](https://llvm.org/docs/)：编译器中间表示、优化和代码生成的学习资料。

## 怎样引用厂商性能数字

引用时至少保留以下上下文：

1. 对比的是哪个前代节点或哪款产品；
2. 是同功耗、同性能、同电压还是其他条件；
3. 数字来自设计估计、测试芯片还是量产产品；
4. 适用于特定电路还是整个产品组合；
5. 信息是正式发布、路线图还是媒体报道。

例如，不同厂商的“2nm”“18A”“A16”首先是各自工艺代际名称，不能仅按数字大小推断晶体管密度或产品性能。官方宣称的PPA改善也不应直接套用到所有芯片。

## 内容纠错

如果发现概念错误、失效链接或已经变化的技术状态，请在[GitHub仓库](https://github.com/lanceCryp/chip-from-zero/issues)提交问题。最好附上原始来源、对应章节和建议修改理由。
