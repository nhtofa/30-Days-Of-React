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

[<< Day 28](../27_Ref/27_ref.md) | [Day 29 >>](../29_explore/29_explore.md)

![30 Days of React banner](../images/30_days_of_react_banner_day_29.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Production Deployment**: Optimizing React applications for production (bundling, compression).
> - **Advanced Topics**: Concepts like Server-Side Rendering (SSR) and Server Components.


# Explore

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

Congratulations for making to this far. You are are unstoppable. So far you have learned lots of concepts and also built several mini-projects. I believe those mini-projects have helped you to understand React very well. After this, you can work on a sole or group React project. You can also expand your skill by using different packages (classnames, lodash, react-helmet, recharts, etc.), implementing PWA, styled components and CSS libraries with React application. In addition, learn SEO, accessibility, responsiveness and browser compatibility. Explore more and increase your knowledge in the domain. Read the [React documentation](https://reactjs.org/). Now, you should feel confident enough about your React skill and you should also start applying for entry or junior softer developer or front end developer positions. No one will tell you that you are read for a job, so you should make yourself ready.

# Exercises

## Exercises: Level 1

1. Polish your GitHub and make your projects as clean as possible
2. Work on your portfolio
3. Create LinkedIn account if you don't have yet. If you have LinkedIn account make it as attractive as possible. It will give a high chance for potential recruiters and companies to know more about you. In addition, there are lots of materials and people who can be used as motivation on daily basis.
4. Follow the author on LinkedIn, Twitter or GitHuh if he created impact on your life.
5. Become an ambassador of CodingForAll by supporting and advocating our causes.
6. Write about 30DaysOfReact on different platforms and create an opportunity for others to get a valuable skill.

## Exercises: Level 2

Coming ...

🎉 CONGRATULATIONS ! 🎉

[<< Day 27](../27_Ref/27_ref.md) | [Day 29>>]()

## Exercise Answers

### Level 1 Solutions
1. Next.js is a full-stack React framework that adds server-side rendering (SSR), static site generation (SSG), file-system based routing, server actions, and automated optimizations.
2. Server Actions run code on the server, triggered directly from forms or custom events in client components.
3. App Router uses folder-based routing and Server Components by default. Pages Router maps file names to routes and runs on the client.
4. Tailwind CSS provides utility-first classes to style applications directly inside HTML templates.
5. WebRTC enables direct peer-to-peer real-time communication (audio, video, data transfer) in the browser.

### Level 2 Solutions
1. Simple Next.js endpoint mock:
   ```typescript
   export async function GET() {
     return Response.json({ status: "healthy", version: "1.0.0" });
   }
   ```
2. Local Storage saving wrapper:
   ```javascript
   function saveToStore(key, value) {
     if (typeof window !== "undefined") {
       window.localStorage.setItem(key, JSON.stringify(value));
     }
   }
   ```
