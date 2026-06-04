# Day 27: Refs in React 19

## Refs Overview
Refs provide a way to access DOM nodes or React elements created in the render method directly.

---

## React 19 Ref Updates

React 19 updates how refs are processed to make them simpler and cleaner:
1. **Ref as a Prop:** You no longer need `forwardRef` to pass a ref from a parent to a child. You can just pass `ref` as a normal prop!
2. **Ref Cleanups:** Callback refs can now return a cleanup function. When the component unmounts, React will automatically call the returned cleanup function.

### Summary of Ref Changes

| Feature | Old standard (React 18 and earlier) | Modern React 19 Standard |
| --- | --- | --- |
| **Passing Refs to Children** | Must wrap child in `React.forwardRef((props, ref) => ...)` | Pass `ref` as a normal prop: `const MyChild = ({ ref }) => ...` |
| **Callback Ref Cleanup** | Pass `null` to the ref callback when unmounting | Return a cleanup function directly from the ref callback |

---

### Example: Passing Ref as a Normal Prop

```js
import React, { useRef } from 'react'
import { createRoot } from 'react-dom/client'

// Child component accesses ref directly from props (No forwardRef wrapper!)
const CustomInput = ({ label, ref }) => {
  return (
    <div>
      <label>{label}</label>
      <input ref={ref} type="text" placeholder="Type something..." />
    </div>

> [!NOTE]
> ### 🔑 Key Topics Covered
> - **DOM Access with Refs**: Accessing raw DOM elements (inputs, canvases) directly in components.
> - **React 19 Ref Props**: Passing ref objects directly as regular properties without forwardRef.
> - **Ref Cleanup**: Implementing cleanup callbacks when ref elements are detached.


  )
}

const App = () => {
  const inputRef = useRef(null)

  const focusInput = () => {
    inputRef.current.focus()
  }

  return (
    <div>
      <CustomInput label="Username:" ref={inputRef} />
      <button onClick={focusInput}>Focus Input Field</button>
    </div>
  )
}

const rootElement = document.getElementById('root')
const root = createRoot(rootElement)
root.render(<App />)
```

### Example: Ref Cleanup Function

```js
const ComponentWithCallbackRef = () => {
  return (
    <input
      ref={(element) => {
        if (element) {
          console.log('DOM node created')
        }
        
        // Return a cleanup function: React 19 calls this when the element unmounts!
        return () => {
          console.log('DOM node removed')
        }
      }}
    />
  )
}
```

## Exercise Answers

### Level 1 Solutions
1. Refs are escape hatches used to reference mutable values that do not trigger component re-renders when updated.
2. State updates trigger component re-renders. Ref updates do not trigger component re-renders.
3. To access DOM elements directly (e.g. focusing inputs, measuring layouts, triggering audio/video plays).
4. Ref objects are created using `useRef(initialValue)`. Values are read and updated via the `refObject.current` property.
5. Standard React refs are not forwarded to custom child components unless wrapped in the `forwardRef` API.

### Level 2 Solutions
1. Input Focus control using Refs:
   ```jsx
   import { useRef } from 'react';
   export default function AutoFocusInput() {
     const inputRef = useRef(null);
     const focusInput = () => {
       if (inputRef.current) inputRef.current.focus();
     };
     return (
       <div>
         <input ref={inputRef} type="text" />
         <button onClick={focusInput}>Focus Input</button>
       </div>
     );
   }
   ```
2. Click Counter Ref:
   ```jsx
   import { useRef } from 'react';
   export default function ClickRefLogger() {
     const clickCount = useRef(0);
     const handleClick = () => {
       clickCount.current += 1;
       console.log('Total clicks (no re-render):', clickCount.current);
     };
     return <button onClick={handleClick}>Click Me</button>;
   }
   ```
