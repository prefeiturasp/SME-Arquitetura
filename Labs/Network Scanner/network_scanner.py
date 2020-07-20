import os
import json
import re

import pandas as pd
import numpy as np
import networkx as nx
import matplotlib.pyplot as plt
import plotly.graph_objects as go
from pyvis.network import Network

import dash
import dash_core_components as dcc
import dash_html_components as html

from ruruki.graphs import Graph


HOST_LINE_REGEX = re.compile(r'^(?:Nmap\ scan\ report\ for\ )+(?:([a-zA-Z0-9\.\-\_]+\ \(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\))|(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}))')
PORT_LINE_REGEX = re.compile(r'^[0-9]+\/(tcp)')


def read_nmap_file(filename):
    file = open(filename, "r")
    content = file.read()
    file.close()
    return content


def save_json_file(filename, target):
    file = open("%s.json" % filename, "w")
    file.write(json.dumps(target))
    file.close()


def convert_nmapfiles_to_json():
    ipfiles = os.listdir("ips")
    for filename in ipfiles:
        if filename.endswith(".json"):
            continue
        filepath = "ips/%s" % filename
        content = read_nmap_file(filepath)
        json = nmap_to_json(content)
        save_json_file(filepath, json)
        print("%s parsed" % filename)


def nmap_to_json(file_content):
    target = {
        "name": "",
        "ip": "",
        "ports": []
    }
    target['ports'] = []

    for line in file_content.splitlines():
        match = PORT_LINE_REGEX.match(line)
        if match is not None:
            port = handle_nmap_port_match(match)
            target['ports'].append(int(port))
            continue

        match = HOST_LINE_REGEX.match(line)
        if match is not None:
            host = handle_nmap_host_match(match)
            splitted = host.split(' ')
            if len(splitted) > 1:
                target['name'] = splitted[0]
                target['ip'] = splitted[1].replace('(', '').replace(')', '')
            else:
                target['ip'] = host
            continue
    
    return target


def handle_nmap_port_match(match):
    return match.group().replace('/tcp', '')


def handle_nmap_host_match(match):
    groups = match.groups()
    return groups[0] if groups[0] is not None else groups[1]


def ping(ip):
    return os.popen("ping %s -t 1" % ip).read()


def nmap(ip):
    return os.popen("nmap %s -PN" % ip).read()


def save_nmap_result(ip, result):
    file = open("ips/%s.txt" % ip, "w")
    file.write(result)
    file.close()


def scan(first, second, third, start):
    for octet in range(start, 254):
        ip = "%i.%i.%i.%i" % (first, second, third, octet)
        result = ping(ip)
        if not result.__contains__("100.0%% packet loss"):
            result = nmap(ip)
            save_nmap_result(ip, result)
            print("[%s] is UP" % ip)
            continue
        print("[%s] is DOWN" % ip)


def read_all_nmaps():
    file_list = os.listdir("ips")
    file_list = [filename for filename in file_list if filename.endswith(".json")]
    targets = []
    for filename in file_list:
        with open("ips/%s" % filename, "r") as file:
            targets.append(json.load(file))
    return targets


def generate_network_graph():
    targets = read_all_nmaps()

    # Relation between network layers and final terminals
    labels = []
    labels_index = {}   
    net = Network("100%", "100%", directed=True)

    for target in targets:
        if target['ip'] == '':
            continue
        octets = target['ip'].split('.')

        if not octets[0] in labels_index:
            net.add_node(octets[0])
            labels.append(octets[0])
            labels_index[octets[0]] = len(labels)-1
        
        if not octets[1] in labels_index:
            net.add_node(octets[1])
            labels.append(octets[1])
            labels_index[octets[1]] = len(labels)-1
        
        if not octets[2] in labels_index:
            net.add_node(octets[2])
            labels.append(octets[2])
            labels_index[octets[2]] = len(labels)-1

        if not target['ip'] in labels_index:
            net.add_node(target['ip'], shape="image", image="icons/svg/013-server-9.svg")
            labels.append(target['ip'])
            labels_index[target['ip']] = len(labels)-1
        
        # first layer
        net.add_edge(octets[0], octets[1])
        net.add_edge(octets[1], octets[2])
        net.add_edge(octets[2], target['ip'])

    net.show(name="static/SME Network.html")


if __name__ == "__main__":
    # scan(10, 50, 1, 1)
    # convert_nmapfiles_to_json()
    generate_network_graph()

