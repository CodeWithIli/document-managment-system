import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr. rendor',
    dataIndex: 'ordinalNr',
    editable: true,
  },
  {
    title: 'Emri mbiemri',
    dataIndex: 'fullname',
    editable: true,
  },
  {
    title: 'Përgjegjësia',
    dataIndex: 'responsability',
    editable: true,
  },

  {
    title: 'Fleta që njihet',
    dataIndex: 'knownPage',
    editable: true,
  },
  {
    title: 'Data e njohjes',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Firma',
    dataIndex: 'signature',
    editable: true,
  },
]
const newData = {
  type: 'lista_personave_qe_njihen_me_dosjen',
  ordinalNr: '',
  knownPage: '',
  responsability: '',
  fullname: '',
  date: ``,
  signature: '',
}

function ObjektiPersonsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default ObjektiPersonsList
