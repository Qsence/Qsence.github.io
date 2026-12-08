/**
 * Product Offer schema + visible wholesale "from" price.
 * Keep price in sync with on-page copy (Google requires match).
 * Update PRICE_FROM when list price changes.
 */
(function (global) {
  const PRICE_CURRENCY = 'USD';
  /** Starting FOB China wholesale unit price per kg (1kg spool basis). */
  const PRICE_FROM = '4.50';
  const PRICE_VALID_UNTIL = '2027-12-31';
  const MOQ_KG = 50;

  function buildOffer(opts) {
    const url = opts && opts.url ? opts.url : '';
    const seller = opts && opts.seller
      ? opts.seller
      : { '@type': 'Organization', name: 'Qianshuo' };

    return {
      '@type': 'Offer',
      url,
      price: PRICE_FROM,
      priceCurrency: PRICE_CURRENCY,
      priceValidUntil: PRICE_VALID_UNTIL,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      description:
        `Wholesale B2B from USD ${PRICE_FROM}/kg FOB China · MOQ ${MOQ_KG}kg · OEM quote on request`,
      seller,
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0',
          currency: PRICE_CURRENCY,
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'US',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 7,
            maxValue: 25,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 7,
            maxValue: 35,
            unitCode: 'DAY',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'US',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/ReturnShippingFees',
      },
    };
  }

  function priceLabel(t) {
    const tr = typeof t === 'function' ? t : (_k, fb) => fb;
    return tr(
      'prod_price_from',
      `From USD ${PRICE_FROM}/kg · MOQ ${MOQ_KG}kg · FOB China (OEM quote)`
    )
      .replace(/\{price\}/g, PRICE_FROM)
      .replace(/\{moq\}/g, String(MOQ_KG));
  }

  global.ProductOffer = {
    PRICE_FROM,
    PRICE_CURRENCY,
    MOQ_KG,
    PRICE_VALID_UNTIL,
    buildOffer,
    priceLabel,
  };
})(typeof window !== 'undefined' ? window : globalThis);
