import React from 'react';

import {
    Divider,
    Typography,
    Table,
    TableContainer,
    TableCell,
    TableBody,
    TableHead,
    TableRow,
    Paper,
    Fab
} from '@material-ui/core';

import { Link } from 'react-router-dom';

import ServicesService from '../../services/ServicesService';

import AddIcon from '@material-ui/icons/Add';

export default class ServicesView extends React.Component {
    state = {
        services: []
    };

    constructor() {
        super();
    }

    componentDidMount() {
        ServicesService.get().then((result) => {
            this.setState({
                services: result.data.data
            });
        });
    }

    render() {
        return <div className="viewContent">
            <Typography variant="h5" color="textSecondary">Services</Typography>
            <Divider></Divider>

            <div style={{ marginTop: "20px" }}>
                <TableContainer component={Paper}>
                    <Table aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Url</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {this.state.services.map((row) => (
                                <TableRow key={row.id}>
                                    <TableCell component="th" scope="row">
                                        {row.id}
                                    </TableCell>
                                    <TableCell>{row.name}</TableCell>
                                    <TableCell>{row.protocol + "://" + row.host + ":" + row.port + row.path}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Fab color="primary" component={Link} to="/services/new" aria-label="add" style={{ position: "absolute", bottom: "32px", right: "32px" }}>
                    <AddIcon />
                </Fab>
            </div>
        </div>;
    }
}
