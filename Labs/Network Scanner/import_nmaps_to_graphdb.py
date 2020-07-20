#!/bin/python

import os
import sys
import json
from ruruki.graphs import Graph

DATABASE_FILEPATH="./db/sme_network.db"

MACHINE_VERTEX="machine"
PORT_VERTEX="port"

EXPOSED_EDGE="exposed"


def start_graph_db(db):
    if os._exists(DATABASE_FILEPATH):
        db.load(open(DATABASE_FILEPATH, "w"))
    db.add_vertex_constraint(MACHINE_VERTEX, "ip")
    db.add_vertex_constraint(PORT_VERTEX, "number")


def filter_json_files(file_list):
    return [file for file in file_list if file.endswith('.json')]


def start_import():
    db = Graph()
    start_graph_db(db)
    file_list = os.listdir('./ips')
    file_list = filter_json_files(file_list)

    if len(file_list) == 0:
        print('0 nmap/json files has been found on ./ips. Exiting')
        exit(0)

    for filename in file_list:
        with open('ips/%s' % filename, 'r') as file:
            try:
                target = json.load(file)
                target_vertex = db.get_or_create_vertex(MACHINE_VERTEX, ip=target['ip'], name=target['name'])
                for port_number in target["ports"]:
                    port_vertex = db.get_or_create_vertex(PORT_VERTEX, number=str(port_number))
                    db.get_or_create_edge(target_vertex, EXPOSED_EDGE, port_vertex)
            except Exception as ex:
                print('[ FAIL ] Failed to parse json file: ips/%s' % filename)
                print('[ TRACE ] %s' % ex)
                continue
            print('[ INFO ] Target %s imported' % target['ip'])

    db.dump(open(DATABASE_FILEPATH, "w"))
    print('[ INFO ] Targets imported, exiting...')


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print('Usage: python3 import_nmaps_to_graphdb.py port_number')
        print('Ex.: All ips with mysql exposed: python3 import_nmaps_to_graphdb.py 3306')
        exit(0)

    db = Graph()
    db.load(open(DATABASE_FILEPATH))
    v_port = db.get_vertices(label=PORT_VERTEX, number=str(sys.argv[1])).pop()
    machines_with_mysql = db.get_edges(label=EXPOSED_EDGE, tail=v_port).all()
    for relation in machines_with_mysql:
        head_id = relation.as_dict()['head_id']
        print(db.get_vertex(head_id).as_dict()['properties'])
