#!/bin/python3

from datetime import datetime
import random
import time
import os
import csv
import sys
from csv import reader
from influxdb import client as influxdb


class MalformedParameterException(Exception):
    pass


class ParameterNotFoundException(Exception):
    pass


def read_csv(filepath):
    with open(filepath) as f:
        return [x.split(',') for x in f.readlines()[1:]]


def import_file_to_db(db, filepath):
    csv_lines = read_csv(filepath)

    for line in csv_lines:
        timestamp = int(line[0])/1000
        try:
            metric = {
                "measurement": "jmeter",
                "time": datetime.fromtimestamp(int(timestamp)).isoformat(),
                "fields": {
                    "timeStamp": int(timestamp),
                    "elapsed": line[1],
                    "label": line[2],
                    "responseCode": line[3],
                    "responseMessage": line[4],
                    "threadName": line[5],
                    "dataType": line[6],
                    "success": line[7],
                    "failureMessage": line[8],
                    "bytes": line[9],
                    "sentBytes": line[10],
                    "grpThreads": line[11],
                    "allThreads": line[12],
                    "url": line[13],
                    "latency":  line[14],
                    "idleTime": line[15],
                    "connect": line[16]
                }
            }
            db.write_points([metric])
        except Exception as identifier:
            print("[ FAIL ] Failed to import metric")
            print(line)


def print_usage():
    print('Usage jmeter-influxdb-importer [host, port, user, pass, name, file]\n')
    print('--host\t\tHostname of InfluxDB Server\n')
    print('--port\t\tPort number of HTTP InfluxDB Server\n')
    print('--user\t\tUsername of InfluxDB Server\n')
    print('--pass\t\tPassword of InfluxDB Server\n')
    print('--name\t\tDatabase name of InfluxDB Server\n')
    print('--file\t\tFull filepath of csv file to import\n')
    print('\n\n')
    print('Example: python3 jmeter-influxdb-importer.py --host=127.0.0.1 --port=8086 --user=user --pass=secret --name=mydb --file="/path/to/file name.csv"')


def get_arg_info(name, remove_prefix=True, prefix='--', split_token='='):
    for arg, i in sys.argv:
        if arg.startswith(name):
            arg_info = arg.replace(prefix, '') if remove_prefix else sys.argv[i]
            arg_info = arg_info.split(split_token)

            if len(arg_info) != 2:
                raise MalformedParameterException("Parameter is malformed: %s" % arg)

            return {
                'name': arg_info[0],
                'value': arg_info[1]
            }
    raise ParameterNotFoundException("Parameter not found: %s" % name)


if __name__ == "__main__":
    if len(sys.argv) < 7:
        print_usage()
        exit(1)
    
    db_host = get_arg_info('--host')['value']
    db_port = get_arg_info('--port')['value']
    db_user = get_arg_info('--user')['value']
    db_pass = get_arg_info('--pass')['value']
    db_name = get_arg_info('--name')['value']

    db = influxdb.InfluxDBClient(db_host, db_port, db_user, db_pass, db_name)
    try:
        db.create_database(db_name)
    except:
        print("Database already exists")
    import_file_to_db(db, get_arg_info('--file')['value'])
