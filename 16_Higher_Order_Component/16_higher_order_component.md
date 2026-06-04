<div align="center">
  <h1> 30 Days Of React: Higher Order Component</h1>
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

[<< Day 15](../15_Third_Party_Packages/15_third_party_packages.md) | [Day 17 >>](../17_React_Router/17_react_router.md)

![30 Days of React banner](../images/30_days_of_react_banner_day_16.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **HOC Patterns**: Reusing component logic by creating Higher-Order Components.
> - **Component Composition**: Wrapping components to inject extra functionalities or props.


- [Higher Order Component](#higher-order-component)
- [Exercises](#exercises)
  - [Exercises: Level 1](#exercises-level-1)
  - [Exercises: Level 2](#exercises-level-2)
  - [Exercises: Level 3](#exercises-level-3)

# Higher Order Component

> [!NOTE]
> **React 19.2 Upgrade & Modernization:** This section has been updated to follow React 19.2 standards. Legacy patterns (like `ReactDOM.render` and defaultProps for functional components) have been deprecated. Always use functional components with hooks, the modern `createRoot` API, and standard React 19 Context/Refs behaviors.

The term higher order component is similar to higher order function in JavaScript. In JavaScript, a higher order function is a function that takes another function as a parameter or return another function.

Similar to higher order function, a higher order component takes a component and return another component.
This definition will make sense with examples. Look at the example below for better understand.

```js
// One way of writing a Higher Order Component(HOC)
import React from 'react'
const higherOrderComponent = (Component) => {
  return (props) => {
    return <Component {...props} />
  }
}
```

Most of the time third party libraries use higher order component. For instance redux, react-router-dom and material-u use higher order component.

```js
import React from 'react'
import { createRoot } from 'react-dom/client'

const Button = ({ onClick, text, style }) => {
  return (
    <button onClick={onClick} style={style}>
      {text}
    </button>
  )
}

// Rename to match the call below
const buttonWithSuperPower = (CompParam) => {
  const buttonStyles = {
    backgroundColor: '#61dbfb',
    padding: '10px 25px',
    border: 'none',
    borderRadius: 5,
    margin: 3,
    cursor: 'pointer',
    fontSize: 18,
    color: 'white',
  }
  return (props) => {
    return <CompParam {...props} style={buttonStyles} />
  }
}
const NewButton = buttonWithSuperPower(Button)

// Modern functional component
const App = () => {
  return (
    <div className='App'>
      <Button text='No Style' />
      <NewButton text='Styled Button' />
    </div>
  )
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

Let's make the buttonWithStyle higher order take more parameter in addition to the component.

import React from 'react'
import { createRoot } from 'react-dom/client'

const Button = ({ onClick, text, style }) => {
  return (
    <button onClick={onClick} style={style}>
      {text}
    </button>
  )
}

// Rename function to match calls below
const buttonWithSuperPower = (CompParam, name = 'default') => {
  const colors = [
    {
      name: 'default',
      backgroundColor: '#e7e7e7',
      color: '#000000',
    },
    {
      name: 'react',
      backgroundColor: '#61dbfb',
      color: '#ffffff',
    },
    {
      name: 'success',
      backgroundColor: '#4CAF50',
      color: '#ffffff',
    },
    {
      name: 'info',
      backgroundColor: '#2196F3',
      color: '#ffffff',
    },
    {
      name: 'warning',
      backgroundColor: '#ff9800',
      color: '#ffffff',
    },
    {
      name: 'danger',
      backgroundColor: '#f44336',
      color: '#ffffff',
    },
  ]
  const { backgroundColor, color } = colors.find((c) => c.name === name)

  const buttonStyles = {
    backgroundColor,
    padding: '10px 45px',
    border: 'none',
    borderRadius: 3,
    margin: 3,
    cursor: 'pointer',
    fontSize: '1.25rem',
    color,
  }
  return (props) => {
    return <CompParam {...props} style={buttonStyles} />
  }
}

const NewButton = buttonWithSuperPower(Button)
const ReactButton = buttonWithSuperPower(Button, 'react')
const InfoButton = buttonWithSuperPower(Button, 'info')
const SuccessButton = buttonWithSuperPower(Button, 'success')
const WarningButton = buttonWithSuperPower(Button, 'warning')
const DangerButton = buttonWithSuperPower(Button, 'danger')

// Modern functional component
const App = () => {
  return (
    <div className='App'>
      <Button text='No Style' onClick={() => alert('I am not styled yet')} />
      <NewButton
        text='Styled Button'
        onClick={() => alert('I am the default style')}
      />
      <ReactButton text='React' onClick={() => alert('I have react color')} />
      <InfoButton
        text='Info'
        onClick={() => alert('I am styled with info color')}
      />
      <SuccessButton text='Success' onClick={() => alert('I am successful')} />
      <WarningButton
        text='Warning'
        onClick={() => alert('I warn you many times')}
      />
      <DangerButton
        text='Danger'
        onClick={() => alert('Oh no, you can not restore it')}
      />
    </div>
  )
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

The is above example is one use case of Higher Order Component. However, its use case is is more than just styling simple button. It has enormous use cases, it allow us to reuse component and enhance a component with style and functionality. In the coming sections, we will cover React Router and we will use HOC and you will not be surprised when you see one component wrap another component.

# Exercises

## Exercises: Level 1

1. What is higher order function
2. What is Higher Order Component
3. What is the difference between higher order function and higher order component?
4. A higher order component can allow us to enhance a component. (T or F)

## Exercises: Level 2

1. Make a higher order component which can handle all the input type.

## Exercises: Level 3

coming

🎉 CONGRATULATIONS ! 🎉

[<< Day 15](../15_Third_Party_Packages/15_third_party_packages.md) | [Day 17 >>](../17_React_Router/17_react_router.md)

## Exercise Answers

### Level 1 Solutions
1. A Higher-Order Component (HOC) is a functional pattern that takes a component as an argument and returns an enhanced component.
2. HOC names are prefixed with `with` (e.g. `withAuth`, `withLogger`) by convention.
3. Pass parameters as arguments to the wrapping HOC function: `withAuth(MyComponent, 'admin')`.
4. HOCs can introduce nested wrapper hell and prop namespace collisions. React Hooks are generally preferred for sharing logic.
5. In modern codebases, HOCs are mostly replaced by custom hooks or context providers.

### Level 2 Solutions
1. Authentication verification HOC:
   ```jsx
   import React from 'react';
   
   export function withAuth(WrappedComponent) {
     return function EnhancedComponent(props) {
       const isLoggedIn = true; // Mock check
       if (!isLoggedIn) {
         return <div>Access Denied. Please log in.</div>;
       }
       return <WrappedComponent {...props} />;
     };
   }
   ```
2. Simple Logger wrapper HOC:
   ```jsx
   import React, { useEffect } from 'react';
   
   export function withLogger(Component) {
     return function LoggingComponent(props) {
       useEffect(() => {
         console.log('Component mounted with props:', props);
       }, [props]);
       return <Component {...props} />;
     };
   }
   ```
