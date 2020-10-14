import React from 'react';
import {
    Divider, Grid, Paper, Typography, Backdrop, CircularProgress
} from '@material-ui/core';
import StatusService from '../../services/StatusService';

const numberCardStyle = {
    padding: "10px",
    textAlign: "center",
    margin: "5px"
};

const memoryCards = [
    { key: 'kong_locks', label: 'Kong Locks' },
    { key: 'kong', label: 'Kong' },
    { key: 'kong_process_events', label: 'Process Events' },
    { key: 'kong_db_cache_miss', label: 'DB Cache Miss' },
    { key: 'kong_db_cache', label: 'DB Cache' },
    { key: 'kong_healthchecks', label: 'Health Checks' },
    { key: 'kong_cluster_events', label: 'Cluster Events' },
    { key: 'kong_core_db_cache', label: 'Core DB Cache' },
    { key: 'prometheus_metrics', label: 'Prometheus Metrics' },
    { key: 'kong_rate_limiting_counters', label: 'Limiting Counters' },
];

const serverCards = [
    { key: 'total_requests', label: 'Total Requests' },
    { key: 'connections_handled', label: 'Conns Handled' },
    { key: 'connections_accepted', label: 'Conns Accepted' },
    { key: 'connections_reading', label: 'Conns Reading' },
    { key: 'connections_active', label: 'Conns Active' },
    { key: 'connections_waiting', label: 'Conns Waiting' },
];

const renderMemoryCard = (memoryCardItem, memorySection) => <Grid item xs={3} key={memoryCardItem.key}>
    <Paper style={numberCardStyle}>
        <Typography variant="h5">{memorySection.lua_shared_dicts[memoryCardItem.key].allocated_slabs.toString()}</Typography>
        {memoryCardItem.label}
    </Paper>
</Grid>;

const renderServerCard = (serverCardInfo, serverSection) => <Grid item xs={3}>
    <Paper style={numberCardStyle}>
        <Typography variant="h5">{serverSection[serverCardInfo.key].toString()}</Typography>
        {serverCardInfo.label}
    </Paper>
</Grid>;

export default class DashboardView extends React.Component {
    state = {
        status: null,
        isLoading: false,
    };

    componentDidMount() {
        this.setState({
            isLoading: true
        });

        StatusService.get().then((result) => {
            this.setState({
                status: result.data,
                isLoading: false
            });
        });
    }

    renderDatabaseSection = () => <div>
        <Typography variant="h5" color="textSecondary">Database</Typography>
        <Divider></Divider>
        <Grid container spacing={4} style={{marginTop: "10px", marginBottom: "20px"}}>
            <Grid item xs={3}>
                <Paper style={numberCardStyle}>
                    <Typography variant="h5">{this.state.status.database.reachable.toString()}</Typography>
                    Database Reachable
                </Paper>
            </Grid>
        </Grid>
    </div>;

    renderServerSection = () => <div>
        <Typography variant="h5" color="textSecondary">Server</Typography>
        <Divider></Divider>
        <Grid container spacing={4} style={{marginTop: "10px", marginBottom: "20px"}}>
            {serverCards.map((card) => renderServerCard(card, this.state.status.server))}
        </Grid>
    </div>;

    renderMemorySection = () => <div>
        <Typography variant="h5" color="textSecondary">Memory</Typography>
        <Divider></Divider>
        <Grid container spacing={4} style={{marginTop: "10px", marginBottom: "20px"}}>
            {memoryCards.map((card) => renderMemoryCard(card, this.state.status.memory))}
        </Grid>
    </div>;

    render() {
        return this.state.status != null ? (
            <div className="viewContent">
                <this.renderServerSection></this.renderServerSection>
                <this.renderDatabaseSection></this.renderDatabaseSection>
                <this.renderMemorySection></this.renderMemorySection>
            </div>
        ) : <Backdrop open={this.state.isLoading} style={{zIndex: 9999}}>
                <CircularProgress color="inherit" />
            </Backdrop>;
    }
}
