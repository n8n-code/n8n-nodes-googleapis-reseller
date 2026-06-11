import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { customersDescription } from './resources/customers';
import { resellernotifyDescription } from './resources/resellernotify';
import { subscriptionsDescription } from './resources/subscriptions';

export class GoogleapisReseller implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Reseller',
		name: 'N8nDevGoogleapisReseller',
		icon: { light: 'file:./googleapis-reseller.png', dark: 'file:./googleapis-reseller.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Execute Channel Services console functions at scale, including order placement and customer data access.',
		defaults: { name: 'Googleapis Reseller' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisResellerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Customers",
					"value": "Customers",
					"description": ""
				},
				{
					"name": "Resellernotify",
					"value": "Resellernotify",
					"description": ""
				},
				{
					"name": "Subscriptions",
					"value": "Subscriptions",
					"description": ""
				}
			],
			"default": ""
		},
		...customersDescription,
		...resellernotifyDescription,
		...subscriptionsDescription
		],
	};
}
