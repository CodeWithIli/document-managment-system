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
    dataIndex: 'responsibility',
    editable: true,
  },

  {
    title: 'Me cfarë faqe është njohur',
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
  responsibility: '',
  fullname: '',
  date: ``,
  signature: '',
}

function PersonalePersonsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default PersonalePersonsList
