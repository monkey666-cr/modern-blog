---
title: 'TypeScript 入门指南：为 JavaScript 添加类型安全'
date: '2024-01-05'
excerpt: 'TypeScript 是 JavaScript 的超集，它添加了静态类型检查，帮助你编写更安全、更可维护的代码。'
tags: ['TypeScript', 'JavaScript', '前端开发']
author: 'Modern Blog'
coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=450&fit=crop'
---

# TypeScript 入门指南：为 JavaScript 添加类型安全

TypeScript 是由微软开发的开源编程语言，它在 JavaScript 的基础上添加了静态类型系统。

## 为什么使用 TypeScript？

### 1. 类型安全

TypeScript 可以在编译时捕获类型错误：

```typescript
function add(a: number, b: number): number {
  return a + b
}

add(1, 2)    // ✓ 正确
add('1', 2)  // ✗ 错误：类型不匹配
```

### 2. 更好的 IDE 支持

类型信息让 IDE 能够提供：

- 智能代码补全
- 实时错误检测
- 重构支持

### 3. 更好的代码文档

类型定义本身就是很好的文档：

```typescript
interface User {
  id: number
  name: string
  email: string
  age?: number  // 可选属性
}

function createUser(user: User): User {
  return { ...user }
}
```

## 基础类型

TypeScript 支持以下基本类型：

```typescript
// 基本类型
let isDone: boolean = false
let count: number = 10
let name: string = 'TypeScript'

// 数组
let list: number[] = [1, 2, 3]
let list2: Array<number> = [1, 2, 3]

// 元组
let tuple: [string, number] = ['hello', 10]

// 枚举
enum Color {
  Red,
  Green,
  Blue,
}
let c: Color = Color.Green

// Any 和 Unknown
let notSure: any = 4
let unsure: unknown = 4
```

## 接口和类型别名

### 接口

```typescript
interface Point {
  x: number
  y: number
}

interface Point3D extends Point {
  z: number
}
```

### 类型别名

```typescript
type Point = {
  x: number
  y: number
}

type ID = string | number
```

## 泛型

泛型让你能够编写可重用的组件：

```typescript
function identity<T>(arg: T): T {
  return arg
}

let output1 = identity<string>('hello')
let output2 = identity(123)  // 类型推断
```

## 开始使用

安装 TypeScript：

```bash
npm install -g typescript
```

创建配置文件：

```bash
tsc --init
```

编译 TypeScript：

```bash
tsc
```

## 总结

TypeScript 是现代 JavaScript 开发的必备工具。它提供了类型安全、更好的开发体验和更可维护的代码。

开始学习 TypeScript，你的代码质量将得到显著提升！
