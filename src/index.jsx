import ReactDOM from 'react-dom/client'
import {Provider} from "react-redux";
import {RouterProvider} from "react-router-dom";

import {router} from "@routes/route.jsx";
import {injectStore} from "@actions/api.js";

import '@/*/index.scss'
import '@/*/i18n.js'
import { store } from "@/*/store/store.js";

injectStore(store)

ReactDOM.createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
)
