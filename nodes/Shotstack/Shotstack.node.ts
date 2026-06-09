import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { serveDescription } from './resources/serve';
import { editDescription } from './resources/edit';

export class Shotstack implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Shotstack',
		name: 'N8nDevShotstack',
		icon: { light: 'file:./shotstack.svg', dark: 'file:./shotstack.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Shotstack is a video, image and audio editing service that allows for the automated generation of videos, images and audio using JSON and a RESTful API',
		defaults: { name: 'Shotstack' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevShotstackApi',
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
					"name": "Serve",
					"value": "Serve",
					"description": ""
				},
				{
					"name": "Edit",
					"value": "Edit",
					"description": ""
				}
			],
			"default": ""
		},
		...serveDescription,
		...editDescription
		],
	};
}
