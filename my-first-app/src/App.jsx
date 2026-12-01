import React from 'react'
import CardContainer from './CardContainer'
import ClickEvent from './ClickEvent'
import UseStatePracticeOne from './IncDecCounter'
import UseStatePracticeTwo from './ShowOrHide'
import UseStatePracticeThree from './DelProfile'
import UseStatePracticeFour from './FormFill'
import UseStatePracticeFive from './ToDoList'
import UseEffectPracticeOne from './UseEffectPracticeOne'
import UseEffectPracticeTwo from './UseEffectPracticeTwo'
import UseEffectPracticeThree from './UseEffectPracticeThree'
import UseEffectPracticeFour from './UseEffectPracticeFour'
import UseContext from './UseContext'
import UseReducerExampleOne from './UseReducerExampleOne'
import UseReducerExampleTwo from './UseReducerExampleTwo'
import UseRefExampleOne from './UseRefExampleOne'
import UseRefExampleTwo from './UseRefExampleTwo'
import UseMemoExample from './UseMemoExample'
import UseCallBackExample from './UseCallBackExample'
import CustomHookExampleOne from './CustomHookExampleOne'
import CustomHookExampleTwo from './CustomHookExampleTwo'
import CustomHookExampleThree from './CustomHookExampleThree'
import CustomHookExampleFour from './CustomHookExampleFour'
import { Routes,Route } from 'react-router-dom'
import NavBar from './Nav-Components/NavBar'
import Home from './Nav-Components/Home'
import About from './Nav-Components/About'
import Contact from './Nav-Components/Contact'
import Success from './Nav-Components/Success'
import NotFound from './Nav-Components/NotFound'
import Projects from './Nav-Components/Projects'
import FeaturedProjects from './Nav-Components/Sub-Nav-Components/FeaturedProjects'
import NewProjects from './Nav-Components/Sub-Nav-Components/NewProjects'

const App = () => {

//   • useState: A React Hook that lets a functional component store and update local state (data that changes over time, like age or salary). Updating state triggers a component re-render.
// • useCallback: A React Hook that caches (memoizes) a function definition between renders so that it keeps the exact same memory reference unless one of its specified dependencies changes.
// • React.memo: A Higher-Order Component (HOC) that wraps a child component and tells React to skip re-rendering it if its props have not changed since the last render.
  return (
    <>
   <NavBar />
    <Routes>

    <Route path='/' element={<Home/>}/>
     <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/success' element={<Success/>}/>
     <Route path='/projects' element={<Projects />}>
  <Route path='new-projects' element={<NewProjects />} />
  <Route path='featured-projects' element={<FeaturedProjects />} />
</Route>


        <Route path='*' element={<NotFound/>}/>
    
    </Routes>

    <UseStatePracticeOne />
    <UseStatePracticeTwo />
    <UseStatePracticeThree />
    <UseStatePracticeFour />
    <UseStatePracticeFive />

    <UseEffectPracticeOne/>
    <UseEffectPracticeTwo/>
    <UseEffectPracticeThree/>
    <UseEffectPracticeFour />


    <UseContext />


    <UseReducerExampleOne/>
    <UseReducerExampleTwo />

    <UseRefExampleOne />
    <UseRefExampleTwo />


    <UseMemoExample />


    <UseCallBackExample />

    <CustomHookExampleOne />
    <CustomHookExampleTwo />
     <CustomHookExampleThree />
     <CustomHookExampleFour />


    <ClickEvent />
    <CardContainer />
    </>
  )
}

export default App