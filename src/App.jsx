import { useState } from 'react'
import store from './component/redux/cakes/store'
import './App.css'
import CakeContainer from './component/CakeContainer'
import { Provider } from 'react-redux'

function App() {

  return (
    <Provider store={store}>
    <div className="App">
    <CakeContainer />
    </div>
    </Provider>
  )
}

export default App
