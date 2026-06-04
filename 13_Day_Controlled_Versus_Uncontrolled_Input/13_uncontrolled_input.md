<div align="center">
  <h1> 30 Days Of React: Uncontrolled Component</h1>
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

[<< Day 12](../12_Day_Forms/12_forms.md) | [Day 14 >>]()

![30 Days of React banner](../images/30_days_of_react_banner_day_13.jpg)

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **Uncontrolled Components**: Using refs or direct DOM access instead of state for form inputs.
> - **Form Data Collection**: Extracting values from multiple input fields on submit.


- [Uncotrolled Components](#uncotrolled-components)
  - [Getting data from an uncontrolled input](#getting-data-from-an-uncontrolled-input)
  - [Getting multiple input data from form](#getting-multiple-input-data-from-form)
- [Exercises](#exercises)
  - [Exercises: Level 1](#exercises-level-1)

# Uncontrolled Components

> [!NOTE]
> **React 19.2 Standard:** In modern React production code, uncontrolled components are implemented inside functional components using the **`useRef`** hook. 
> The class component examples shown below (using `React.createRef()`) are legacy practices. For modern development, prioritize the functional equivalent using `useRef`.

In the previous day challenge we have covered controlled inputs. In react most of the time we use controlled inputs as recommended on the official [documentation of React](https://reactjs.org/docs/uncontrolled-components.html).

To write an uncontrolled component, instead of writing an event handler for every state update, you can use a ref to get form values from the DOM. In uncontrolled input we get data from input fields like traditional HTML form data handling.

An example of uncontrolled component

## Getting data from an uncontrolled input

```js
import React, { Component } from 'react'
import { createRoot } from 'react-dom/client'

class App extends Component {
  firstName = React.createRef()

  handleSubmit = (e) => {
    e.preventDefault()
    console.log(this.firstName.current.value)
  }

  render() {
    return (
      <div className='App'>
        <form onSubmit={this.handleSubmit}>
          <label htmlFor='firstName'>First Name: </label>
          <input
            type='text'
            id='firstName'
            name='firstName'
            placeholder='First Name'
            ref={this.firstName}
          />
          <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

## Getting multiple input data from form

We can grab multiple input data from DOM. We are not directly targeting the DOM but React is getting data from DOM using ref.

```js
import React, { Component } from 'react'
import { createRoot } from 'react-dom/client'

class App extends Component {
  firstName = React.createRef()
  lastName = React.createRef()
  country = React.createRef()
  title = React.createRef()

  handleSubmit = (e) => {
    // stops the default behavior of form element specifically refreshing of page
    e.preventDefault()

    console.log(this.firstName.current.value)
    console.log(this.lastName.current.value)
    console.log(this.title.current.value)
    console.log(this.country.current.value)

    const data = {
      firstName: this.firstName.current.value,
      lastName: this.lastName.current.value,
      title: this.title.current.value,
      country: this.country.current.value,
    }
    // the is the place we connect backend api to send the data to the database
    console.log(data)
  }

  render() {
    return (
      <div className='App'>
        <h3>Add Student</h3>
        <form onSubmit={this.handleSubmit}>
          <div>
            <input
              type='text'
              name='firstName'
              placeholder='First Name'
              ref={this.firstName}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type='text'
              name='lastName'
              placeholder='Last Name'
              ref={this.lastName}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type='text'
              name='country'
              placeholder='Country'
              ref={this.country}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <input
              type='text'
              name='title'
              placeholder='Title'
              ref={this.title}
              onChange={this.handleChange}
            />
          </div>

          <button className='btn btn-success'>Submit</button>
        </form>
      </div>
    )
  }
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

Most of the time we use controlled input instead of uncontrolled input. In case if you want to target some element on the DOM you will use ref to get the content of that element. Don't touch directly using pure JavaScript. When you develop a React application do not touch the DOM directly because React has its own way of handling the DOM manipulation.

# Exercises

## Exercises: Level 1

1. What is a controlled input?
2. What is an uncontrolled input
3. How do you get a content of a certain HTML element in React ?
4. Why it is not a good idea to touch the DOM directly in React ?
5. What is most frequently used in React ? Controlled or Uncontrolled input.
6. What do you need to write uncontrolled input?
7. Does state require to write uncontrolled input?
8. When do you use uncontrolled input?
9. When do you use controlled input?
10. Do you use a controlled or uncontrolled input to validate form input fields?

🎉 CONGRATULATIONS ! 🎉

[<< Day 12](../12_Day_Forms/12_forms.md) | [Day 14 >>]()

## Exercise Answers

### Level 1 Solutions
1. Controlled inputs store values in React state, making them highly testable. Uncontrolled inputs store values directly in the DOM.
2. In uncontrolled inputs, values are read using React `ref` references (e.g. `inputRef.current.value`).
3. Form validation is easier with controlled inputs because state values are checked immediately on keypress.
4. Binds form input elements to React state variables.
5. Bypasses state sync, allowing raw input value queries using DOM nodes.

### Level 2 Solutions
1. Uncontrolled input with Refs:
   ```jsx
   import { useRef } from 'react';
   export default function RefForm() {
     const textRef = useRef(null);
     const showValue = () => {
       alert(textRef.current.value);
     };
     return (
       <div>
         <input ref={textRef} type="text" />
         <button onClick={showValue}>Display</button>
       </div>
     );
   }
   ```
2. Validation on Submit (Controlled):
   ```jsx
   import { useState } from 'react';
   export default function ValidatedInput() {
     const [val, setVal] = useState('');
     const [err, setErr] = useState('');
     const handleCheck = () => {
       if (val.length < 5) {
         setErr('Minimum size is 5 chars.');
       } else {
         setErr('');
       }
     };
     return (
       <div>
         <input value={val} onChange={(e) => setVal(e.target.value)} />
         <button onClick={handleCheck}>Check</button>
         {err && <p style={{ color: 'red' }}>{err}</p>}
       </div>
     );
   }
   ```
