import type { INodeProperties } from 'n8n-workflow';

export const customersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					]
				}
			},
			"options": [
				{
					"name": "Reseller Customers Insert",
					"value": "Reseller Customers Insert",
					"action": "Reseller Customers Insert",
					"description": "Orders a new customer's account. Before ordering a new customer account, establish whether the customer account already exists using the [`customers.get`](/admin-sdk/reseller/v1/reference/customers/get) If the customer account exists as a direct Google account or as a resold customer account from another reseller, use the `customerAuthToken\\` as described in [order a resold account for an existing customer](/admin-sdk/reseller/v1/how-tos/manage_customers#create_existing_customer). For more information about ordering a new customer account, see [order a new customer account](/admin-sdk/reseller/v1/how-tos/manage_customers#create_customer). After creating a new customer account, you must provision a user as an administrator. The customer's administrator is required to sign in to the Admin console and sign the G Suite via Reseller agreement to activate the account. Resellers are prohibited from signing the G Suite via Reseller agreement on the customer's behalf. For more information, see [order a new customer account](/admin-sdk/reseller/v1/how-tos/manage_customers#tos).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers"
						}
					}
				},
				{
					"name": "Reseller Customers Get",
					"value": "Reseller Customers Get",
					"action": "Reseller Customers Get",
					"description": "Gets a customer account. Use this operation to see a customer account already in your reseller management, or to see the minimal account information for an existing customer that you do not manage. For more information about the API response for existing customers, see [retrieving a customer account](/admin-sdk/reseller/v1/how-tos/manage_customers#get_customer).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}"
						}
					}
				},
				{
					"name": "Reseller Customers Patch",
					"value": "Reseller Customers Patch",
					"action": "Reseller Customers Patch",
					"description": "Updates a customer account's settings. This method supports patch semantics. You cannot update `customerType` via the Reseller API, but a `\"team\"` customer can verify their domain and become `customerType = \"domain\"`. For more information, see [Verify your domain to unlock Essentials features](https://support.google.com/a/answer/9122284).",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}"
						}
					}
				},
				{
					"name": "Reseller Customers Update",
					"value": "Reseller Customers Update",
					"action": "Reseller Customers Update",
					"description": "Updates a customer account's settings. You cannot update `customerType` via the Reseller API, but a `\"team\"` customer can verify their domain and become `customerType = \"domain\"`. For more information, see [update a customer's settings](/admin-sdk/reseller/v1/how-tos/manage_customers#update_customer).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /apps/reseller/v1/customers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Customer Auth Token",
			"name": "customerAuthToken",
			"description": "The `customerAuthToken` query string is required when creating a resold account that transfers a direct customer's subscription or transfers another reseller customer's subscription to your reseller management. This is a hexadecimal authentication token needed to complete the subscription transfer. For more information, see the administrator help center.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "customerAuthToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Alternate Email",
			"name": "alternateEmail",
			"type": "string",
			"default": "",
			"description": "Like the \"Customer email\" in the reseller tools, this email is the secondary contact used if something happens to the customer's service such as service outage or a security issue. This property is required when creating a new \"domain\" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a \"team\" customer.",
			"routing": {
				"send": {
					"property": "alternateEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Customer Domain",
			"name": "customerDomain",
			"type": "string",
			"default": "",
			"description": "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
			"routing": {
				"send": {
					"property": "customerDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Customer Domain Verified",
			"name": "customerDomainVerified",
			"type": "boolean",
			"default": true,
			"description": "Whether the customer's primary domain has been verified.",
			"routing": {
				"send": {
					"property": "customerDomainVerified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Customer ID",
			"name": "customerId",
			"type": "string",
			"default": "",
			"description": "This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.",
			"routing": {
				"send": {
					"property": "customerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Customer Type",
			"name": "customerType",
			"type": "options",
			"default": "customerTypeUnspecified",
			"description": "Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).",
			"options": [
				{
					"name": "Customer Type Unspecified",
					"value": "customerTypeUnspecified"
				},
				{
					"name": "Domain",
					"value": "domain"
				},
				{
					"name": "Team",
					"value": "team"
				}
			],
			"routing": {
				"send": {
					"property": "customerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "reseller#customer",
			"description": "Identifies the resource as a customer. Value: `reseller#customer`",
			"routing": {
				"send": {
					"property": "kind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "phoneNumber",
			"type": "string",
			"default": "",
			"description": "Customer contact phone number. Must start with \"+\" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, \"123\". This field is silently ignored if invalid.",
			"routing": {
				"send": {
					"property": "phoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Postal Address",
			"name": "postalAddress",
			"type": "json",
			"default": "{\n  \"kind\": \"customers#address\"\n}",
			"description": "JSON template for address of a customer.",
			"routing": {
				"send": {
					"property": "postalAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Primary Admin",
			"name": "primaryAdmin",
			"type": "json",
			"default": "{}",
			"description": "JSON template for primary admin in case of TEAM customers",
			"routing": {
				"send": {
					"property": "primaryAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "Resource UI URL",
			"name": "resourceUiUrl",
			"type": "string",
			"default": "",
			"description": "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
			"routing": {
				"send": {
					"property": "resourceUiUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Insert"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/reseller/v1/customers/{customerId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Get"
					]
				}
			}
		},
		{
			"displayName": "Customer ID",
			"name": "customerId",
			"required": true,
			"description": "This can be either the customer's primary domain name or the customer's unique identifier. If the domain name for a customer changes, the old domain name cannot be used to access the customer, but the customer's unique identifier (as returned by the API) can always be used. We recommend storing the unique identifier in your systems where applicable.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /apps/reseller/v1/customers/{customerId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Customer ID",
			"name": "customerId",
			"required": true,
			"description": "This can be either the customer's primary domain name or the customer's unique identifier. If the domain name for a customer changes, the old domain name cannot be used to access the customer, but the customer's unique identifier (as returned by the API) can always be used. We recommend storing the unique identifier in your systems where applicable.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Alternate Email",
			"name": "alternateEmail",
			"type": "string",
			"default": "",
			"description": "Like the \"Customer email\" in the reseller tools, this email is the secondary contact used if something happens to the customer's service such as service outage or a security issue. This property is required when creating a new \"domain\" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a \"team\" customer.",
			"routing": {
				"send": {
					"property": "alternateEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Customer Domain",
			"name": "customerDomain",
			"type": "string",
			"default": "",
			"description": "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
			"routing": {
				"send": {
					"property": "customerDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Customer Domain Verified",
			"name": "customerDomainVerified",
			"type": "boolean",
			"default": true,
			"description": "Whether the customer's primary domain has been verified.",
			"routing": {
				"send": {
					"property": "customerDomainVerified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Customer ID",
			"name": "customerId",
			"type": "string",
			"default": "",
			"description": "This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.",
			"routing": {
				"send": {
					"property": "customerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Customer Type",
			"name": "customerType",
			"type": "options",
			"default": "customerTypeUnspecified",
			"description": "Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).",
			"options": [
				{
					"name": "Customer Type Unspecified",
					"value": "customerTypeUnspecified"
				},
				{
					"name": "Domain",
					"value": "domain"
				},
				{
					"name": "Team",
					"value": "team"
				}
			],
			"routing": {
				"send": {
					"property": "customerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "reseller#customer",
			"description": "Identifies the resource as a customer. Value: `reseller#customer`",
			"routing": {
				"send": {
					"property": "kind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "phoneNumber",
			"type": "string",
			"default": "",
			"description": "Customer contact phone number. Must start with \"+\" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, \"123\". This field is silently ignored if invalid.",
			"routing": {
				"send": {
					"property": "phoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Postal Address",
			"name": "postalAddress",
			"type": "json",
			"default": "{\n  \"kind\": \"customers#address\"\n}",
			"description": "JSON template for address of a customer.",
			"routing": {
				"send": {
					"property": "postalAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Primary Admin",
			"name": "primaryAdmin",
			"type": "json",
			"default": "{}",
			"description": "JSON template for primary admin in case of TEAM customers",
			"routing": {
				"send": {
					"property": "primaryAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "Resource UI URL",
			"name": "resourceUiUrl",
			"type": "string",
			"default": "",
			"description": "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
			"routing": {
				"send": {
					"property": "resourceUiUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Patch"
					]
				}
			}
		},
		{
			"displayName": "PUT /apps/reseller/v1/customers/{customerId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Customer ID",
			"name": "customerId",
			"required": true,
			"description": "This can be either the customer's primary domain name or the customer's unique identifier. If the domain name for a customer changes, the old domain name cannot be used to access the customer, but the customer's unique identifier (as returned by the API) can always be used. We recommend storing the unique identifier in your systems where applicable.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Alternate Email",
			"name": "alternateEmail",
			"type": "string",
			"default": "",
			"description": "Like the \"Customer email\" in the reseller tools, this email is the secondary contact used if something happens to the customer's service such as service outage or a security issue. This property is required when creating a new \"domain\" customer and should not use the same domain as `customerDomain`. The `alternateEmail` field is not necessary to create a \"team\" customer.",
			"routing": {
				"send": {
					"property": "alternateEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Customer Domain",
			"name": "customerDomain",
			"type": "string",
			"default": "",
			"description": "The customer's primary domain name string. `customerDomain` is required when creating a new customer. Do not include the `www` prefix in the domain when adding a customer.",
			"routing": {
				"send": {
					"property": "customerDomain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Customer Domain Verified",
			"name": "customerDomainVerified",
			"type": "boolean",
			"default": true,
			"description": "Whether the customer's primary domain has been verified.",
			"routing": {
				"send": {
					"property": "customerDomainVerified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Customer ID",
			"name": "customerId",
			"type": "string",
			"default": "",
			"description": "This property will always be returned in a response as the unique identifier generated by Google. In a request, this property can be either the primary domain or the unique identifier generated by Google.",
			"routing": {
				"send": {
					"property": "customerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Customer Type",
			"name": "customerType",
			"type": "options",
			"default": "customerTypeUnspecified",
			"description": "Identifies the type of the customer. Acceptable values include: * `domain`: Implies a domain-verified customer (default). * `team`: Implies an email-verified customer. For more information, see [managed teams](https://support.google.com/a/users/answer/9939479).",
			"options": [
				{
					"name": "Customer Type Unspecified",
					"value": "customerTypeUnspecified"
				},
				{
					"name": "Domain",
					"value": "domain"
				},
				{
					"name": "Team",
					"value": "team"
				}
			],
			"routing": {
				"send": {
					"property": "customerType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "reseller#customer",
			"description": "Identifies the resource as a customer. Value: `reseller#customer`",
			"routing": {
				"send": {
					"property": "kind",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "phoneNumber",
			"type": "string",
			"default": "",
			"description": "Customer contact phone number. Must start with \"+\" followed by the country code. The rest of the number can be contiguous numbers or respect the phone local format conventions, but it must be a real phone number and not, for example, \"123\". This field is silently ignored if invalid.",
			"routing": {
				"send": {
					"property": "phoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Postal Address",
			"name": "postalAddress",
			"type": "json",
			"default": "{\n  \"kind\": \"customers#address\"\n}",
			"description": "JSON template for address of a customer.",
			"routing": {
				"send": {
					"property": "postalAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Primary Admin",
			"name": "primaryAdmin",
			"type": "json",
			"default": "{}",
			"description": "JSON template for primary admin in case of TEAM customers",
			"routing": {
				"send": {
					"property": "primaryAdmin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
		{
			"displayName": "Resource UI URL",
			"name": "resourceUiUrl",
			"type": "string",
			"default": "",
			"description": "URL to customer's Admin console dashboard. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task in the Admin console.",
			"routing": {
				"send": {
					"property": "resourceUiUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"Reseller Customers Update"
					]
				}
			}
		},
];
