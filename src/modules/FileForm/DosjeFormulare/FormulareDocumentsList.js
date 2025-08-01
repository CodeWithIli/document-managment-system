import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  // {
  //   title: 'Nr',
  //   dataIndex: 'nr',
  //   editable: true,
  // },
  {
    title: 'Emertimi',
    dataIndex: 'name',
    editable: true,
  },
  {
    title: 'Data',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Sasia e fleteve',
    dataIndex: 'pagesAmount',
    editable: true,
  },
  {
    title: 'Perfundimi',
    dataIndex: 'conclusion',
    editable: true,
  },
]
const newData = {
  type: 'dokumentet',
  name: '',
  date: ``,
  pagesAmount: '',
  conclusion: '',
}

function FormulareDocumentsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default FormulareDocumentsList
