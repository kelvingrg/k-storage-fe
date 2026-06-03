import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import './assets/css/index.scss'
import App from './App.tsx'
import { ApolloProvider } from "@apollo/client/react";
import {client} from "./api/graphql";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <BrowserRouter>
    <ApolloProvider client={client}>
        <App />
    </ApolloProvider>
      </BrowserRouter>
  </StrictMode>,
)

    </BrowserRouter>
  </StrictMode>,
)
