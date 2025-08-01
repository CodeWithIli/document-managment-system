import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr',
    dataIndex: 'nr',
    editable: true,
  },
  {
    title: 'Grada',
    dataIndex: 'grade',
    editable: true,
  },
  {
    title: 'Emri mbiemri',
    dataIndex: 'fullname',
    editable: true,
  },
  {
    title: 'Data',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Arsyet',
    dataIndex: 'reasons',
    editable: true,
  },
]
const newData = {
  type: 'punetoret_operativ_qe_drejtojne_perpunimin',
  nr: '',
  grade: ``,
  fullname: '',
  date: ``,
  reasons: '',
}

function FormulareWorkersList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default FormulareWorkersList
