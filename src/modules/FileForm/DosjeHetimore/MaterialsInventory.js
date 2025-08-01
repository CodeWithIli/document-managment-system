import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr.rendor',
    dataIndex: 'ordinalNr',
    editable: true,
  },
  {
    title: 'Emertimi i materialit',
    dataIndex: 'name',
    editable: true,
  },
  {
    title: 'Prej sa faqesh perbehet',
    dataIndex: 'pagesAmount',
    editable: true,
  },
  {
    title: 'Data që mban',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Nr. fletëve në dosje',
    dataIndex: 'pagesNumber',
    editable: true,
  },
  {
    title: 'Vërejtje',
    dataIndex: 'remarks',
    editable: true,
  },
]
const newData = {
  type: 'materialet',
  ordinalNr: '',
  name: '',
  pagesAmount: '',
  date: '',
  pagesNumber: '',
  remarks: '',
}

function MaterialsInventory(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default MaterialsInventory
