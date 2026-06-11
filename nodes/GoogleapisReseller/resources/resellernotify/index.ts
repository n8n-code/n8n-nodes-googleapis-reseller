import type { INodeProperties } from 'n8n-workflow';

export const resellernotifyDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Resellernotify"
					]
				}
			},
			"options": [
				{
					"name": "Reseller Resellernotify Getwatchdetails",
					"value": "Reseller Resellernotify Getwatchdetails",
					"action": "Reseller Resellernotify Getwatchdetails",
					"description": "Returns all the details of the watch corresponding to the reseller.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/reseller/v1/resellernotify/getwatchdetails"
						}
					}
				},
				{
					"name": "Reseller Resellernotify Register",
					"value": "Reseller Resellernotify Register",
					"action": "Reseller Resellernotify Register",
					"description": "Registers a Reseller for receiving notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/resellernotify/register"
						}
					}
				},
				{
					"name": "Reseller Resellernotify Unregister",
					"value": "Reseller Resellernotify Unregister",
					"action": "Reseller Resellernotify Unregister",
					"description": "Unregisters a Reseller for receiving notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/resellernotify/unregister"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /apps/reseller/v1/resellernotify/getwatchdetails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Resellernotify"
					],
					"operation": [
						"Reseller Resellernotify Getwatchdetails"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/resellernotify/register",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Resellernotify"
					],
					"operation": [
						"Reseller Resellernotify Register"
					]
				}
			}
		},
		{
			"displayName": "Service Account Email Address",
			"name": "serviceAccountEmailAddress",
			"description": "The service account which will own the created Cloud-PubSub topic.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "serviceAccountEmailAddress",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Resellernotify"
					],
					"operation": [
						"Reseller Resellernotify Register"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/resellernotify/unregister",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Resellernotify"
					],
					"operation": [
						"Reseller Resellernotify Unregister"
					]
				}
			}
		},
		{
			"displayName": "Service Account Email Address",
			"name": "serviceAccountEmailAddress",
			"description": "The service account which owns the Cloud-PubSub topic.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "serviceAccountEmailAddress",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Resellernotify"
					],
					"operation": [
						"Reseller Resellernotify Unregister"
					]
				}
			}
		},
];
