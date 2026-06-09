import type { INodeProperties } from 'n8n-workflow';

export const serveDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Serve"
					]
				}
			},
			"options": [
				{
					"name": "Get Asset By Render ID",
					"value": "Get Asset By Render ID",
					"action": "Get Asset by Render ID",
					"description": "A render may generate more than one file, such as a video, thumbnail and poster image. When the assets are created the only known id is the render id returned by the original [render request](#render-video), status  request or webhook. This endpoint lets you look up one or more assets by the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/assets/render/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Delete Asset",
					"value": "Delete Asset",
					"action": "Delete Asset",
					"description": "Delete an asset by its asset id. If a render creates multiple assets, such as thumbnail and poster images, each asset must be deleted individually by the asset id.\n\n**base URL:** https://api.shotstack.io/serve/{version}",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/assets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Asset",
					"value": "Get Asset",
					"action": "Get Asset",
					"description": "The Serve API is used to interact with, and delete hosted assets including videos, images, audio files,  thumbnails and poster images. Use this endpoint to fetch an asset by asset id. Note that an asset id is unique for each asset and different from the render id.\n\n**base URL:** https://api.shotstack.io/serve/{version}",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/assets/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /assets/render/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Serve"
					],
					"operation": [
						"Get Asset By Render ID"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_developerkey",
			"type": "string",
			"default": "",
			"description": "Set the **x-api-key** header with your provided key for the correct environment (v1 or stage). Include the header in all calls to the API that are secured with a key.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Serve"
					],
					"operation": [
						"Get Asset By Render ID"
					]
				}
			}
		},
		{
			"displayName": "DELETE /assets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Serve"
					],
					"operation": [
						"Delete Asset"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_developerkey",
			"type": "string",
			"default": "",
			"description": "Set the **x-api-key** header with your provided key for the correct environment (v1 or stage). Include the header in all calls to the API that are secured with a key.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Serve"
					],
					"operation": [
						"Delete Asset"
					]
				}
			}
		},
		{
			"displayName": "GET /assets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Serve"
					],
					"operation": [
						"Get Asset"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_developerkey",
			"type": "string",
			"default": "",
			"description": "Set the **x-api-key** header with your provided key for the correct environment (v1 or stage). Include the header in all calls to the API that are secured with a key.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Serve"
					],
					"operation": [
						"Get Asset"
					]
				}
			}
		},
];
