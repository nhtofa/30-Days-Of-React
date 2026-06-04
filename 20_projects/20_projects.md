<div align="center">
  <h1> 30 Days Of React: Projects</h1>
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

[<< Day 19](../19_projects/19_projects.md) | [Day 21>>]()

![30 Days of React banner](../images/30_days_of_react_banner_day_20.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Interactive Applications**: Designing user-driven apps like a dynamic theme builder or task tracker.
> - **State Composition**: Managing state lift-up and synchronizing parent-child interactions.


- [Projects](#projects)
- [Exercises](#exercises)
  - [Exercises: Level 1](#exercises-level-1)

# Projects

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

Congratulations for making it to this far. Now, you have a solid understanding of React. I believe we have covered most important features of React and your are ready to work on projects. What we have covered so far is the old version of React. Starting from Day 20, we will learn React Hooks. In the next three days you will work on projects only.

# Exercises

## Exercises: Level 1

Use the following two APIs, [all cats](https://api.thecatapi.com/v1/breeds) and [a single cat][https://api.thecatapi.com/v1/images/search?breed_id=abys]. In the single cat API, you can get url property which is the image of the cat.
Your result should look like this [demo](https://www.30daysofreact.com/day-20/cats).

🎉 CONGRATULATIONS ! 🎉

[<< Day 19](../19_projects/19_projects.md) | [Day 21>>]()

## Exercise Answers

### Level 1 Solutions
1. API endpoints are dynamic gateways that expose database operations and system actions over HTTP protocols.
2. JSON Web Tokens (JWT) are signed tokens used to verify client identity and authorize access to restricted routes.
3. CORS (Cross-Origin Resource Sharing) is a browser security mechanism that restricts cross-origin HTTP requests.
4. Environment variables isolate credentials from version control and make it easy to swap endpoints between environments.
5. Unit tests assert that functions return expected outputs, protecting the codebase against regressions.

### Level 2 Solutions
1. Fetching API mock endpoints:
   ```javascript
   async function fetchOrders() {
     const token = 'session-token-abc';
     const res = await fetch('/api/orders', {
       headers: {
         'Authorization': `Bearer ${token}`
       }
     });
     return res.json();
   }
   ```
2. Testing assertions (Jest/React Testing Library):
   ```javascript
   test('verify calculations addition', () => {
     expect(2 + 2).toBe(4);
   });
   ```
