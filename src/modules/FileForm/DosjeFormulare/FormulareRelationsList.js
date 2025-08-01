import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr',
    dataIndex: 'nr',
    editable: true,
  },
  {
    title: 'Emri mbiemri',
    dataIndex: 'fullname',
    editable: true,
  },
  {
    title: 'DI',
    dataIndex: 'idNumber',
    editable: true,
  },
  {
    title: 'Vendbanimi',
    dataIndex: 'residence',
    editable: true,
  },
  {
    title: 'Gjinia lidhjeve',
    dataIndex: 'relationship',
    editable: true,
  },
  {
    title: 'Si karakterizohet qendrimi politik dhe marrdheniet midis tyre',
    dataIndex: 'politicalAttitude',
    editable: true,
  },
]
const newData = {
  type: 'lidhje_familjare_shoqerore',
  nr: '',
  fullname: '',
  idNumber: ``,
  residence: ``,
  relationship: '',
  politicalAttitude: '',
}

function FormulareRelationsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default FormulareRelationsList
