# navigation-stack-react

[![npm version](https://img.shields.io/npm/v/navigation-stack-react.svg?style=flat-square)](https://www.npmjs.com/package/navigation-stack-react)
[![npm downloads](https://img.shields.io/npm/dm/navigation-stack-react.svg?style=flat-square)](https://www.npmjs.com/package/navigation-stack-react)

Using [`navigation-stack`](https://www.npmjs.com/package/navigation-stack) in a React application.

## Install

```
npm install navigation-stack-react --save
```

## Use

* Wrap your application in a `<WithNavigationStack/>` element.
* Use `useNavigationStack()` hook to get a [`NavigationStack`](https://npmjs.com/package/navigation-stack) instance in order to be able to call `.push(newLocation)` or `.replace(newLocation)` methods of it.
* Use `useLocation()` hook to get current location. Use it instead of `navigationStack.current()`.
<!-- * Use `useLocationState()` hook to get or set any state for the current location. -->

```js
import { WebBrowserEnvironment } from 'navigation-stack-react'

import {
  WebBrowserEnvironment,
  WithNavigationStack,
  useNavigationStack,
  useLocation
} from 'navigation-stack-react-react'

export default function App() {
  return (
    <WithNavigationStack
      environment={WebBrowserEnvironment}
      initialLocation={undefined}
      onBeforeLocationChange={...}
      basePath="/example-base-path"
      manageScrollPosition
      scrollPositionSetter={...}>
      <CurrentPage/>
    </WithNavigationStack>
  )
}

function CurrentPage() {
  const location = useLocation()

  if (location.pathname === '/') {
    return <HomePage/>
  } else if (location.pathname === '/about') {
    return <AboutPage/>
  } else {
    return <PageNotFound/>
  }
}

function HomePage() {
  return (
    <div>
      <NavMenu/>
      <h1>Home</h1>
    </div>
  )
}

function AboutPage() {
  return (
    <div>
      <NavMenu/>
      <h1>About</h1>
    </div>
  )
}

function PageNotFound() {
  return (
    <div>
      <NavMenu/>
      <h1>Not Found</h1>
    </div>
  )
}

function NavMenu() {
  const navigationStack = useNavigationStack()

  const createOnClick = (url) => {
    return (event) => {
      event.preventDefault()
      navigationStack.push(url)
    }
  }

  return (
    <ul>
      <li><a href="/" onClick={createOnClick('/')}> Home </a></li>
      <li><a href="/about" onClick={createOnClick('/about')}> About </a></li>
    </ul>
  )
}
```

Properties:

* `environment` — The environment to pass to [`NavigationStack`](https://npmjs.com/package/navigation-stack) constructor.
* `initialLocation?` — The initial location. Leave empty when using `WebBrowserEnvironment`.
* `onBeforeLocationChange?: function` — A function that will be called whenever a navigation to a new location takes place.
  * The arguments are:
    * `location` — The new location.
    * `parameters` object with properties:
      * `redirect: (toLocation) => void` — Could be used to redirect the user to another location.
* `basePath?: string` — The corresponding option of [`NavigationStack`](https://npmjs.com/package/navigation-stack) constructor.
* `manageScrollPosition?: boolean` — The corresponding option of [`NavigationStack`](https://npmjs.com/package/navigation-stack) constructor.
* `scrollPositionSetter?: object` — The corresponding option of [`NavigationStack`](https://npmjs.com/package/navigation-stack) constructor.

Hooks:

* `useNavigationStack()` — Returns a [`NavigationStack`](https://npmjs.com/package/navigation-stack) instance.

* `useLocation()` — Returns the current location.
  * When `onBeforeLocationChange()` function is not passed, or when it is passed but is not `async`, then this hook returns the same value as `navigationStack.current()`.
  * When `onBeforeLocationChange()` function is passed and it is `async` then this hook will only return the new location after `onBeforeLocationChange()` function has finished execution. Until then, it will keep returning the previous location.
    * This is the key difference from `navigationStack.current()` which always returns the current location as shown in the web browser's address bar, whereas `useLocation()` first waits for `onBeforeLocationChange()` function to finish execution and only then starts returning the new location, and until then it keeps returning the previous location. This is useful when `onBeforeLocationChange()` function must prepare the new page for rendering, and until that preparation is made, the new page must not be rendered yet. In that case, `useLocation()` hook ensures that it will not prematurely trigger a "new location should be rendered" action until the new location is actually ready to be rendered.

How to add a scrollable container on a page:

```js
import { ScrollableContainer } from 'navigation-stack-react-react'

function Page() {
  return (
    <div>
      <ScrollableContainer containerKey="scrollable-container" component="div">
        <p>Text</p>
      </ScrollableContainer>
    </div>
  )
}
```

`ScrollableContainer` properties:

* `containerKey` — Scrollable container key. Must be unique among other scrollable containers.
* `component` — React component of the scrollable container. Must accept a `ref`.
* `shouldChangeScrollPositionOnLocationChange` — same as the corresponding option of [`navigationStack.addScrollableContainer()`](https://npmjs.com/package/navigation-stack) function.
* any other properties are passed through to the `component`.

## GitHub

On March 9th, 2020, GitHub, Inc. silently [banned](https://medium.com/@catamphetamine/how-github-blocked-me-and-all-my-libraries-c32c61f061d3) my account (erasing all my repos, issues and comments, even in my employer's private repos) without any notice or explanation. Because of that, all source codes had to be promptly moved to GitLab. The [GitHub repo](https://github.com/catamphetamine/navigation-stack-react) is now only used as a backup (you can star the repo there too), and the primary repo is now the [GitLab one](https://gitlab.com/catamphetamine/navigation-stack-react). Issues can be reported in any repo.
