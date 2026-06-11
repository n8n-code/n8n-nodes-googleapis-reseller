import type { INodeProperties } from 'n8n-workflow';

export const subscriptionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					]
				}
			},
			"options": [
				{
					"name": "Reseller Subscriptions Insert",
					"value": "Reseller Subscriptions Insert",
					"action": "Reseller Subscriptions Insert",
					"description": "Creates or transfer a subscription. Create a subscription for a customer's account that you ordered using the [Order a new customer account](/admin-sdk/reseller/v1/reference/customers/insert.html) method. For more information about creating a subscription for different payment plans, see [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#create_subscription).\\ If you did not order the customer's account using the customer insert method, use the customer's `customerAuthToken` when creating a subscription for that customer. If transferring a G Suite subscription with an associated Google Drive or Google Vault subscription, use the [batch operation](/admin-sdk/reseller/v1/how-tos/batch.html) to transfer all of these subscriptions. For more information, see how to [transfer subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#transfer_a_subscription).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Delete",
					"value": "Reseller Subscriptions Delete",
					"action": "Reseller Subscriptions Delete",
					"description": "Cancels, suspends, or transfers a subscription to direct.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Get",
					"value": "Reseller Subscriptions Get",
					"action": "Reseller Subscriptions Get",
					"description": "Gets a specific subscription. The `subscriptionId` can be found using the [Retrieve all reseller subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#get_all_subscriptions) method. For more information about retrieving a specific subscription, see the information descrived in [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#get_subscription).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Activate",
					"value": "Reseller Subscriptions Activate",
					"action": "Reseller Subscriptions Activate",
					"description": "Activates a subscription previously suspended by the reseller. If you did not suspend the customer subscription and it is suspended for any other reason, such as for abuse or a pending ToS acceptance, this call will not reactivate the customer subscription.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}/activate"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Change Plan",
					"value": "Reseller Subscriptions Change Plan",
					"action": "Reseller Subscriptions Change Plan",
					"description": "Updates a subscription plan. Use this method to update a plan for a 30-day trial or a flexible plan subscription to an annual commitment plan with monthly or yearly payments. How a plan is updated differs depending on the plan and the products. For more information, see the description in [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#update_subscription_plan).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}/changePlan"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Change Renewal Settings",
					"value": "Reseller Subscriptions Change Renewal Settings",
					"action": "Reseller Subscriptions Change Renewal Settings",
					"description": "Updates a user license's renewal settings. This is applicable for accounts with annual commitment plans only. For more information, see the description in [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#update_renewal).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}/changeRenewalSettings"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Change Seats",
					"value": "Reseller Subscriptions Change Seats",
					"action": "Reseller Subscriptions Change Seats",
					"description": "Updates a subscription's user license settings. For more information about updating an annual commitment plan or a flexible plan subscription’s licenses, see [Manage Subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#update_subscription_seat).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}/changeSeats"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Start Paid Service",
					"value": "Reseller Subscriptions Start Paid Service",
					"action": "Reseller Subscriptions Start Paid Service",
					"description": "Immediately move a 30-day free trial subscription to a paid service subscription. This method is only applicable if a payment plan has already been set up for the 30-day trial subscription. For more information, see [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#paid_service).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}/startPaidService"
						}
					}
				},
				{
					"name": "Reseller Subscriptions Suspend",
					"value": "Reseller Subscriptions Suspend",
					"action": "Reseller Subscriptions Suspend",
					"description": "Suspends an active subscription. You can use this method to suspend a paid subscription that is currently in the `ACTIVE` state. * For `FLEXIBLE` subscriptions, billing is paused. * For `ANNUAL_MONTHLY_PAY` or `ANNUAL_YEARLY_PAY` subscriptions: * Suspending the subscription does not change the renewal date that was originally committed to. * A suspended subscription does not renew. If you activate the subscription after the original renewal date, a new annual subscription will be created, starting on the day of activation. We strongly encourage you to suspend subscriptions only for short periods of time as suspensions over 60 days may result in the subscription being cancelled.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apps/reseller/v1/customers/{{$parameter[\"customerId\"]}}/subscriptions/{{$parameter[\"subscriptionId\"]}}/suspend"
						}
					}
				},
				{
					"name": "Reseller Subscriptions List",
					"value": "Reseller Subscriptions List",
					"action": "Reseller Subscriptions List",
					"description": "Lists of subscriptions managed by the reseller. The list can be all subscriptions, all of a customer's subscriptions, or all of a customer's transferable subscriptions. Optionally, this method can filter the response by a `customerNamePrefix`. For more information, see [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/apps/reseller/v1/subscriptions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /apps/reseller/v1/customers/{customerId}/subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Billing Method",
			"name": "billingMethod",
			"type": "string",
			"default": "",
			"description": "Read-only field that returns the current billing method for a subscription.",
			"routing": {
				"send": {
					"property": "billingMethod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Creation Time",
			"name": "creationTime",
			"type": "string",
			"default": "",
			"description": "The `creationTime` property is the date when subscription was created. It is in milliseconds using the Epoch format. See an example Epoch converter.",
			"routing": {
				"send": {
					"property": "creationTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Customer Domain",
			"name": "customerDomain",
			"type": "string",
			"default": "",
			"description": "Primary domain name of the customer",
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Deal Code",
			"name": "dealCode",
			"type": "string",
			"default": "",
			"description": "Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `insert` requests in order to receive discounted rate. This property is optional, regular pricing applies if left empty.",
			"routing": {
				"send": {
					"property": "dealCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "reseller#subscription",
			"description": "Identifies the resource as a Subscription. Value: `reseller#subscription`",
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Plan",
			"name": "plan",
			"type": "json",
			"default": "{\n  \"commitmentInterval\": {}\n}",
			"description": "The `plan` property is required. In this version of the API, the G Suite plans are the flexible plan, annual commitment plan, and the 30-day free trial plan. For more information about the API\"s payment plans, see the API concepts.",
			"routing": {
				"send": {
					"property": "plan",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Purchase Order ID",
			"name": "purchaseOrderId",
			"type": "string",
			"default": "",
			"description": "This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.",
			"routing": {
				"send": {
					"property": "purchaseOrderId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Renewal Settings",
			"name": "renewalSettings",
			"type": "json",
			"default": "{\n  \"kind\": \"subscriptions#renewalSettings\"\n}",
			"description": "JSON template for a subscription renewal settings.",
			"routing": {
				"send": {
					"property": "renewalSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Resource UI URL",
			"name": "resourceUiUrl",
			"type": "string",
			"default": "",
			"description": "URL to customer's Subscriptions page in the Admin console. The read-only URL is generated by the API service. This is used if your client application requires the customer to complete a task using the Subscriptions page in the Admin console.",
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Seats",
			"name": "seats",
			"type": "json",
			"default": "{\n  \"kind\": \"subscriptions#seats\"\n}",
			"description": "JSON template for subscription seats.",
			"routing": {
				"send": {
					"property": "seats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Sku ID",
			"name": "skuId",
			"type": "string",
			"default": "",
			"description": "A required property. The `skuId` is a unique system identifier for a product's SKU assigned to a customer in the subscription. For products and SKUs available in this version of the API, see Product and SKU IDs.",
			"routing": {
				"send": {
					"property": "skuId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Sku Name",
			"name": "skuName",
			"type": "string",
			"default": "",
			"description": "Read-only external display name for a product's SKU assigned to a customer in the subscription. SKU names are subject to change at Google's discretion. For products and SKUs available in this version of the API, see Product and SKU IDs.",
			"routing": {
				"send": {
					"property": "skuName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "This is an optional property.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"type": "string",
			"default": "",
			"description": "The `subscriptionId` is the subscription identifier and is unique for each customer. This is a required property. Since a `subscriptionId` changes when a subscription is updated, we recommend not using this ID as a key for persistent data. Use the `subscriptionId` as described in retrieve all reseller subscriptions.",
			"routing": {
				"send": {
					"property": "subscriptionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Suspension Reasons",
			"name": "suspensionReasons",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Read-only field containing an enumerable of all the current suspension reasons for a subscription. It is possible for a subscription to have many concurrent, overlapping suspension reasons. A subscription's `STATUS` is `SUSPENDED` until all pending suspensions are removed. Possible options include: - `PENDING_TOS_ACCEPTANCE` - The customer has not logged in and accepted the G Suite Resold Terms of Services. - `RENEWAL_WITH_TYPE_CANCEL` - The customer's commitment ended and their service was cancelled at the end of their term. - `RESELLER_INITIATED` - A manual suspension invoked by a Reseller. - `TRIAL_ENDED` - The customer's trial expired without a plan selected. - `OTHER` - The customer is suspended for an internal Google reason (e.g. abuse or otherwise). ",
			"routing": {
				"send": {
					"property": "suspensionReasons",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Transfer Info",
			"name": "transferInfo",
			"type": "json",
			"default": "{}",
			"description": "Read-only transfer related information for the subscription. For more information, see retrieve transferable subscriptions for a customer.",
			"routing": {
				"send": {
					"property": "transferInfo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "Trial Settings",
			"name": "trialSettings",
			"type": "json",
			"default": "{}",
			"description": "The G Suite annual commitment and flexible payment plans can be in a 30-day free trial. For more information, see the API concepts.",
			"routing": {
				"send": {
					"property": "trialSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Insert"
					]
				}
			}
		},
		{
			"displayName": "DELETE /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Delete"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Delete"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Delete"
					]
				}
			}
		},
		{
			"displayName": "Deletion Type",
			"name": "deletionType",
			"required": true,
			"description": "The `deletionType` query string enables the cancellation, downgrade, or suspension of a subscription.",
			"default": "deletion_type_undefined",
			"type": "options",
			"options": [
				{
					"name": "Deletion Type Undefined",
					"value": "deletion_type_undefined"
				},
				{
					"name": "Cancel",
					"value": "cancel"
				},
				{
					"name": "Transfer To Direct",
					"value": "transfer_to_direct"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "deletionType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Get"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Get"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Get"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/activate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Activate"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Activate"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Activate"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changePlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
					]
				}
			}
		},
		{
			"displayName": "Deal Code",
			"name": "dealCode",
			"type": "string",
			"default": "",
			"description": "Google-issued code (100 char max) for discounted pricing on subscription plans. Deal code must be included in `changePlan` request in order to receive discounted rate. This property is optional. If a deal code has already been added to a subscription, this property may be left empty and the existing discounted rate will still apply (if not empty, only provide the deal code that is already present on the subscription). If a deal code has never been added to a subscription and this property is left blank, regular pricing will apply.",
			"routing": {
				"send": {
					"property": "dealCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "subscriptions#changePlanRequest",
			"description": "Identifies the resource as a subscription change plan request. Value: `subscriptions#changePlanRequest`",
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
					]
				}
			}
		},
		{
			"displayName": "Plan Name",
			"name": "planName",
			"type": "string",
			"default": "",
			"description": "The `planName` property is required. This is the name of the subscription's payment plan. For more information about the Google payment plans, see API concepts. Possible values are: - `ANNUAL_MONTHLY_PAY` - The annual commitment plan with monthly payments *Caution: *`ANNUAL_MONTHLY_PAY` is returned as `ANNUAL` in all API responses. - `ANNUAL_YEARLY_PAY` - The annual commitment plan with yearly payments - `FLEXIBLE` - The flexible plan - `TRIAL` - The 30-day free trial plan ",
			"routing": {
				"send": {
					"property": "planName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
					]
				}
			}
		},
		{
			"displayName": "Purchase Order ID",
			"name": "purchaseOrderId",
			"type": "string",
			"default": "",
			"description": "This is an optional property. This purchase order (PO) information is for resellers to use for their company tracking usage. If a `purchaseOrderId` value is given it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters.",
			"routing": {
				"send": {
					"property": "purchaseOrderId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
					]
				}
			}
		},
		{
			"displayName": "Seats",
			"name": "seats",
			"type": "json",
			"default": "{\n  \"kind\": \"subscriptions#seats\"\n}",
			"description": "JSON template for subscription seats.",
			"routing": {
				"send": {
					"property": "seats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changeRenewalSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Renewal Settings"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Renewal Settings"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Renewal Settings"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "subscriptions#renewalSettings",
			"description": "Identifies the resource as a subscription renewal setting. Value: `subscriptions#renewalSettings`",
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Renewal Settings"
					]
				}
			}
		},
		{
			"displayName": "Renewal Type",
			"name": "renewalType",
			"type": "string",
			"default": "",
			"description": "Renewal settings for the annual commitment plan. For more detailed information, see renewal options in the administrator help center. When renewing a subscription, the `renewalType` is a required property.",
			"routing": {
				"send": {
					"property": "renewalType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Renewal Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/changeSeats",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Seats"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Seats"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Seats"
					]
				}
			}
		},
		{
			"displayName": "Kind",
			"name": "kind",
			"type": "string",
			"default": "subscriptions#seats",
			"description": "Identifies the resource as a subscription seat setting. Value: `subscriptions#seats`",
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Seats"
					]
				}
			}
		},
		{
			"displayName": "Licensed Number Of Seats",
			"name": "licensedNumberOfSeats",
			"type": "number",
			"default": 0,
			"description": "Read-only field containing the current number of users that are assigned a license for the product defined in `skuId`. This field's value is equivalent to the numerical count of users returned by the Enterprise License Manager API method: [`listForProductAndSku`](/admin-sdk/licensing/v1/reference/licenseAssignments/listForProductAndSku).",
			"routing": {
				"send": {
					"property": "licensedNumberOfSeats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Seats"
					]
				}
			}
		},
		{
			"displayName": "Maximum Number Of Seats",
			"name": "maximumNumberOfSeats",
			"type": "number",
			"default": 0,
			"description": "This is a required property and is exclusive to subscriptions with `FLEXIBLE` or `TRIAL` plans. This property sets the maximum number of licensed users allowed on a subscription. This quantity can be increased up to the maximum limit defined in the reseller's contract. The minimum quantity is the current number of users in the customer account. *Note: *G Suite subscriptions automatically assign a license to every user.",
			"routing": {
				"send": {
					"property": "maximumNumberOfSeats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Seats"
					]
				}
			}
		},
		{
			"displayName": "Number Of Seats",
			"name": "numberOfSeats",
			"type": "number",
			"default": 0,
			"description": "This is a required property and is exclusive to subscriptions with `ANNUAL_MONTHLY_PAY` and `ANNUAL_YEARLY_PAY` plans. This property sets the maximum number of licenses assignable to users on a subscription. The reseller can add more licenses, but once set, the `numberOfSeats` cannot be reduced until renewal. The reseller is invoiced based on the `numberOfSeats` value regardless of how many of these user licenses are assigned. *Note: *Google Workspace subscriptions automatically assign a license to every user.",
			"routing": {
				"send": {
					"property": "numberOfSeats",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Change Seats"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/startPaidService",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Start Paid Service"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Start Paid Service"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Start Paid Service"
					]
				}
			}
		},
		{
			"displayName": "POST /apps/reseller/v1/customers/{customerId}/subscriptions/{subscriptionId}/suspend",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Suspend"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Suspend"
					]
				}
			}
		},
		{
			"displayName": "Subscription ID",
			"name": "subscriptionId",
			"required": true,
			"description": "This is a required property. The `subscriptionId` is the subscription identifier and is unique for each customer. Since a `subscriptionId` changes when a subscription is updated, we recommend to not use this ID as a key for persistent data. And the `subscriptionId` can be found using the retrieve all reseller subscriptions method.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions Suspend"
					]
				}
			}
		},
		{
			"displayName": "GET /apps/reseller/v1/subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions List"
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
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions List"
					]
				}
			}
		},
		{
			"displayName": "Customer ID",
			"name": "customerId",
			"description": "This can be either the customer's primary domain name or the customer's unique identifier. If the domain name for a customer changes, the old domain name cannot be used to access the customer, but the customer's unique identifier (as returned by the API) can always be used. We recommend storing the unique identifier in your systems where applicable.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "customerId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions List"
					]
				}
			}
		},
		{
			"displayName": "Customer Name Prefix",
			"name": "customerNamePrefix",
			"description": "When retrieving all of your subscriptions and filtering for specific customers, you can enter a prefix for a customer name. Using an example customer group that includes `exam.com`, `example20.com` and `example.com`: - `exa` -- Returns all customer names that start with 'exa' which could include `exam.com`, `example20.com`, and `example.com`. A name prefix is similar to using a regular expression's asterisk, exa*. - `example` -- Returns `example20.com` and `example.com`. ",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "customerNamePrefix",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions List"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "When retrieving a large list, the `maxResults` is the maximum number of results per page. The `nextPageToken` value takes you to the next page. The default is 20.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "Token to specify next page in the list",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Subscriptions"
					],
					"operation": [
						"Reseller Subscriptions List"
					]
				}
			}
		},
];
