import React from 'react'
import Menu from '../navbar/Menu'
import Container from '../container/Container'

function Layout({children}) {
  return (
    <Container>
      {children}
    </Container>
  )
}

export default Layout
