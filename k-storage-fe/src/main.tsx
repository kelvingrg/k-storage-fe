import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApolloProvider } from "@apollo/client/react";
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { client } from './api/graphql';
import './assets/css/index.scss'
import './assets/css/var.scss'


// eslint-disable-next-line react-refresh/only-export-components

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
  <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
    </BrowserRouter>
  </StrictMode>
)