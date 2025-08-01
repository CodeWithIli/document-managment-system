import React from 'react'
import EditCellTable from '../../../shared/components/EditCellTable/EditCellTable'

const columns = [
  {
    title: 'Nr',
    dataIndex: 'nr',
    editable: true,
  },
  {
    title: 'Data e ngjarjes',
    dataIndex: 'date',
    editable: true,
  },
  {
    title: 'Lloji i ngjarjes',
    dataIndex: 'eventType',
    editable: true,
  },
  {
    title: 'Vendi ku ka ndodhur ngjarja',
    dataIndex: 'place',
    editable: true,
  },
  {
    title: 'Vlera e dëmit',
    dataIndex: 'damageValue',
    editable: true,
  },
  {
    title: 'Shkaku i ngjarjes',
    dataIndex: 'cause',
    editable: true,
  },
  {
    title: 'Personi që e shkaktoi',
    dataIndex: 'personWhoCaused',
    editable: true,
  },
  {
    title: 'Masat e marra',
    dataIndex: 'precautions',
    editable: true,
  },
  {
    title: 'Përfundim',
    dataIndex: 'conclusion',
    editable: true,
  },
]
const newData = {
  type: 'ngjarjet',
  nr: ``,
  date: ``,
  eventType: '',
  place: '',
  damageValue: '',
  cause: '',
  personWhoCaused: '',
  precautions: '',
  conclusion: '',
}

function EventsList(props) {
  return <EditCellTable dataSource={props.dataSource} postData={props.postData} addData={newData} columns={columns} />
}

export default EventsList
