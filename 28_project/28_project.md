<div align="center">
  <h1> 30 Days Of React: Project</h1>
  <a class="header-badge" target="_blank" href="https://www.linkedin.com/in/asabeneh/">
  <img src="https://img.shields.io/badge/style--5eba00.svg?label=LinkedIn&logo=linkedin&style=social">
  </a>
  <a class="header-badge" target="_blank" href="https://twitter.com/Asabeneh">
  <img alt="Twitter Follow" src="https://img.shields.io/twitter/follow/asabeneh?style=social">
  </a>

<sub>Author:
<a href="https://www.linkedin.com/in/asabeneh/" target="_blank">Asabeneh Yetayeh</a><br>
<small> October, 2020</small>
</sub>

</div>

[<< Day 27](../27_Ref/27_ref.md) | [Day 29>>]()

![30 Days of React banner](../images/30_days_of_react_banner_day_28.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Capstone Project**: Developing a complete React application implementing context and refs.
> - **System Architecture**: Designing component hierarchies, routing nodes, and local data stores.


# Projects

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

Create Read Delete and Update(CRUD)
Most applications use CRUD operations. For instance, you have been Reading(R) data by fetching from the cat API and countries API. You have been creating(C) when you use input field and item. However, we did not implement updating and deleting functionality so far. Since CRUD is a common operation almost in all big applications it is good to know how to implement it. In this section, we will develop a small application which has creating, reading, updating and deleting functionality.

The todo list is a very common example to learn and master CRUD operations in almost every libraries and frameworks. I would also recommend you to develop a todo list, note taking or a tinny blog application for the sake of mastering CRUD.

In this section, you and I will develop an old version of twitter post.

# Exercises

1. Develop the following application, [twitter tweets](https://www.30daysofreact.com/day-28/twitter-clone). The application has all the CRUD operations. 

🎉 CONGRATULATIONS ! 🎉

[<< Day 27](../27_Ref/27_ref.md) | [Day 29>>]()

## Exercise Answers

### Level 1 Solutions
1. Project planning involves defining scope, requirements, data models, component hierarchies, and milestones before writing code.
2. High-fidelity layouts prevent layout shift bugs, speed up development, and align engineering with design goals.
3. Build-time optimization techniques include bundle splitting, code splitting, lazy loading, and asset compression.
4. Component extraction breaks down monolithic views into modular, reusable, and testable components.
5. Code reviews identify bugs, enforce styling standards, and share knowledge across development teams.

### Level 2 Solutions
1. Component structure map:
   ```
   src/
   ├── components/
   │   └── Card/
   │       └── Card.tsx
   ```
2. Dynamic state togglers:
   ```jsx
   import { useState } from 'react';
   export default function ScoreToggler() {
     const [score, setScore] = useState(0);
     return <button onClick={() => setScore(score + 1)}>{score}</button>;
   }
   ```
