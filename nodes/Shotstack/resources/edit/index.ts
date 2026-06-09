import type { INodeProperties } from 'n8n-workflow';

export const editDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Edit"
					]
				}
			},
			"options": [
				{
					"name": "Post Render",
					"value": "Post Render",
					"action": "Render Asset",
					"description": "Queue and render the contents of a timeline as a video, image or audio file.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/render"
						}
					}
				},
				{
					"name": "Get Render",
					"value": "Get Render",
					"action": "Get Render Status",
					"description": "Get the rendering status, temporary asset url and details of a render by ID.\n\n**base URL:** https://api.shotstack.io/{version}",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/render/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /render",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Edit"
					],
					"operation": [
						"Post Render"
					]
				}
			}
		},
		{
			"displayName": "Callback",
			"name": "callback",
			"type": "string",
			"default": "https://my-server.com/callback.php",
			"description": "An optional webhook callback URL used to receive status notifications when a render completes or fails. See [webhooks](https://shotstack.gitbook.io/docs/guides/architecting-an-application/webhooks) for  more details.",
			"routing": {
				"send": {
					"property": "callback",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Edit"
					],
					"operation": [
						"Post Render"
					]
				}
			}
		},
		{
			"displayName": "Disk",
			"name": "disk",
			"type": "options",
			"default": "local",
			"description": "The disk type to use for storing footage and assets for each render. See [disk types](https://shotstack.gitbook.io/docs/guides/architecting-an-application/disk-types) for more details. <ul>\n  <li>`local` - optimized for high speed rendering with up to 512MB storage</li>\n  <li>`mount` - optimized for larger file sizes and longer videos with 5GB for source footage and 512MB for output render</li>\n</ul>",
			"options": [
				{
					"name": "Local",
					"value": "local"
				},
				{
					"name": "Mount",
					"value": "mount"
				}
			],
			"routing": {
				"send": {
					"property": "disk",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Edit"
					],
					"operation": [
						"Post Render"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Output",
			"name": "output",
			"type": "json",
			"default": "{\n  \"aspectRatio\": \"16:9\",\n  \"destinations\": [\n    {\n      \"exclude\": false,\n      \"provider\": \"shotstack\"\n    }\n  ],\n  \"format\": \"mp4\",\n  \"fps\": 25,\n  \"poster\": {\n    \"capture\": 1\n  },\n  \"quality\": \"medium\",\n  \"range\": {\n    \"length\": 6,\n    \"start\": 3\n  },\n  \"resolution\": \"sd\",\n  \"size\": {\n    \"height\": 800,\n    \"width\": 1200\n  },\n  \"thumbnail\": {\n    \"capture\": 1,\n    \"scale\": 0.3\n  }\n}",
			"description": "The output format, render range and type of media to generate.",
			"routing": {
				"send": {
					"property": "output",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Edit"
					],
					"operation": [
						"Post Render"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Timeline",
			"name": "timeline",
			"type": "json",
			"default": "{\n  \"background\": \"#000000\",\n  \"cache\": true,\n  \"fonts\": [\n    {\n      \"src\": \"https://s3-ap-northeast-1.amazonaws.com/my-bucket/open-sans.ttf\"\n    }\n  ],\n  \"soundtrack\": {\n    \"src\": \"https://s3-ap-northeast-1.amazonaws.com/my-bucket/music.mp3\",\n    \"volume\": 1\n  },\n  \"tracks\": [\n    {\n      \"clips\": [\n        {\n          \"asset\": {\n            \"crop\": {\n              \"bottom\": 0.15,\n              \"top\": 0.15\n            },\n            \"src\": \"https://s3-ap-northeast-1.amazonaws.com/my-bucket/video.mp4\",\n            \"trim\": 2,\n            \"type\": \"video\",\n            \"volume\": 1\n          },\n          \"filter\": \"greyscale\",\n          \"fit\": \"crop\",\n          \"length\": 5,\n          \"offset\": {\n            \"x\": 0.1,\n            \"y\": -0.2\n          },\n          \"opacity\": 1,\n          \"position\": \"center\",\n          \"scale\": 0,\n          \"start\": 2,\n          \"transition\": {}\n        }\n      ]\n    }\n  ]\n}",
			"description": "A timeline represents the contents of a video edit over time, an audio edit over time, in seconds, or an image layout. A timeline consists of layers called tracks. Tracks are composed of titles, images, audio, html or video segments referred to as clips which are placed along the track at specific starting point and lasting for a specific amount of time.",
			"routing": {
				"send": {
					"property": "timeline",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Edit"
					],
					"operation": [
						"Post Render"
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
						"Edit"
					],
					"operation": [
						"Post Render"
					]
				}
			}
		},
		{
			"displayName": "GET /render/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Edit"
					],
					"operation": [
						"Get Render"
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
						"Edit"
					],
					"operation": [
						"Get Render"
					]
				}
			}
		},
];
