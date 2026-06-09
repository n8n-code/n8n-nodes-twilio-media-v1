import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Media Processor",
					"value": "List Media Processor",
					"action": "List Media Processor",
					"description": "Returns a list of MediaProcessors.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/MediaProcessors"
						}
					}
				},
				{
					"name": "Create Media Processor",
					"value": "Create Media Processor",
					"action": "Create Media Processor",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/MediaProcessors"
						}
					}
				},
				{
					"name": "Fetch Media Processor",
					"value": "Fetch Media Processor",
					"action": "Fetch Media Processor",
					"description": "Returns a single MediaProcessor resource identified by a SID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/MediaProcessors/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Media Processor",
					"value": "Update Media Processor",
					"action": "Update Media Processor",
					"description": "Updates a MediaProcessor resource identified by a SID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/MediaProcessors/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Media Recording",
					"value": "List Media Recording",
					"action": "List Media Recording",
					"description": "Returns a list of MediaRecordings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/MediaRecordings"
						}
					}
				},
				{
					"name": "Delete Media Recording",
					"value": "Delete Media Recording",
					"action": "Delete Media Recording",
					"description": "Deletes a MediaRecording resource identified by a SID.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v1/MediaRecordings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Media Recording",
					"value": "Fetch Media Recording",
					"action": "Fetch Media Recording",
					"description": "Returns a single MediaRecording resource identified by a SID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/MediaRecordings/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "List Player Streamer",
					"value": "List Player Streamer",
					"action": "List Player Streamer",
					"description": "Returns a list of PlayerStreamers.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/PlayerStreamers"
						}
					}
				},
				{
					"name": "Create Player Streamer",
					"value": "Create Player Streamer",
					"action": "Create Player Streamer",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/PlayerStreamers"
						}
					}
				},
				{
					"name": "Fetch Player Streamer",
					"value": "Fetch Player Streamer",
					"action": "Fetch Player Streamer",
					"description": "Returns a single PlayerStreamer resource identified by a SID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/PlayerStreamers/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Update Player Streamer",
					"value": "Update Player Streamer",
					"action": "Update Player Streamer",
					"description": "Updates a PlayerStreamer resource identified by a SID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/PlayerStreamers/{{$parameter[\"Sid\"]}}"
						}
					}
				},
				{
					"name": "Fetch Player Streamer Playback Grant",
					"value": "Fetch Player Streamer Playback Grant",
					"action": "Fetch Player Streamer Playback Grant",
					"description": "**This method is not enabled.** Returns a single PlaybackGrant resource identified by a SID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/PlayerStreamers/{{$parameter[\"Sid\"]}}/PlaybackGrant"
						}
					}
				},
				{
					"name": "Create Player Streamer Playback Grant",
					"value": "Create Player Streamer Playback Grant",
					"action": "Create Player Streamer Playback Grant",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/PlayerStreamers/{{$parameter[\"Sid\"]}}/PlaybackGrant"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v1/MediaProcessors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "Order",
			"description": "The sort order of the list by `date_created`. Can be: `asc` (ascending) or `desc` (descending) with `desc` as the default.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "Status to filter by, with possible values `started`, `ended` or `failed`.",
			"default": "failed",
			"type": "options",
			"options": [
				{
					"name": "Failed",
					"value": "failed"
				},
				{
					"name": "Started",
					"value": "started"
				},
				{
					"name": "Ended",
					"value": "ended"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Processor"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/MediaProcessors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Media Processor"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/MediaProcessors<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Media Processor"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/MediaProcessors/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the MediaProcessor resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media Processor"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/MediaProcessors/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the MediaProcessor resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Media Processor"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/MediaProcessors/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Media Processor"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Media Processor"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/MediaRecordings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "Order",
			"description": "The sort order of the list by `date_created`. Can be: `asc` (ascending) or `desc` (descending) with `desc` as the default.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "Status to filter by, with possible values `processing`, `completed`, `deleted`, or `failed`.",
			"default": "processing",
			"type": "options",
			"options": [
				{
					"name": "Processing",
					"value": "processing"
				},
				{
					"name": "Completed",
					"value": "completed"
				},
				{
					"name": "Deleted",
					"value": "deleted"
				},
				{
					"name": "Failed",
					"value": "failed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Processor Sid",
			"name": "ProcessorSid",
			"description": "SID of a MediaProcessor to filter by.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ProcessorSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Source Sid",
			"name": "SourceSid",
			"description": "SID of a MediaRecording source to filter by.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "SourceSid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Media Recording"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v1/MediaRecordings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the MediaRecording resource to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Media Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/MediaRecordings/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the MediaRecording resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media Recording"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Media Recording"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/PlayerStreamers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "Order",
			"description": "The sort order of the list by `date_created`. Can be: `asc` (ascending) or `desc` (descending) with `desc` as the default.",
			"default": "asc",
			"type": "options",
			"options": [
				{
					"name": "Asc",
					"value": "asc"
				},
				{
					"name": "Desc",
					"value": "desc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "Status",
			"description": "Status to filter by, with possible values `created`, `started`, `ended`, or `failed`.",
			"default": "created",
			"type": "options",
			"options": [
				{
					"name": "Created",
					"value": "created"
				},
				{
					"name": "Started",
					"value": "started"
				},
				{
					"name": "Ended",
					"value": "ended"
				},
				{
					"name": "Failed",
					"value": "failed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "Status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "How many resources to return in each list page. The default is 50, and the maximum is 1000.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "Page",
			"description": "The page index. This value is simply for client state.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "Page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "The page token. This is provided by the API.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/PlayerStreamers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/PlayerStreamers<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/PlayerStreamers/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the PlayerStreamer resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/PlayerStreamers/{Sid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the PlayerStreamer resource to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/PlayerStreamers/{Sid}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Player Streamer"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/PlayerStreamers/{Sid}/PlaybackGrant",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Player Streamer Playback Grant"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The SID of the PlayerStreamer resource to fetch.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Player Streamer Playback Grant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Fetch Player Streamer Playback Grant"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/PlayerStreamers/{Sid}/PlaybackGrant",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Streamer Playback Grant"
					]
				}
			}
		},
		{
			"displayName": "Sid",
			"name": "Sid",
			"required": true,
			"description": "The unique string generated to identify the PlayerStreamer resource associated with this PlaybackGrant",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Streamer Playback Grant"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/PlayerStreamers/{Sid}/PlaybackGrant<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Streamer Playback Grant"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_accountsid_authtoken",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for accountSid_authToken",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Player Streamer Playback Grant"
					]
				}
			}
		},
];
