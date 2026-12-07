import React from 'react'
import Column from './Column'

const Table = () => {
  return (
    <React.Fragment>
        <div>Table</div>
        <Table>
        <tbody>
          <tr>
            <Column />
          </tr>
        </tbody>
        
        </Table>
      
    </React.Fragment>
  )
}

export default Table