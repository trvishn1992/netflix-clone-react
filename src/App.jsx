import { Provider } from 'react-redux'
import store from './app/redux/store'
import MovieList from './app/pages/movies/MovieList'

const App = () => {
  return (
    <Provider store={store}>
      <MovieList />
    </Provider>
  )
}

export default App