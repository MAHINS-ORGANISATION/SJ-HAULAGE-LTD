import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';
import type { OrderItem, UserProfile } from '@/constants/data';
import { COMPANY_INFO } from '@/constants/data';

const escapeHtml = (text: string): string => {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

const generateReference = (): string => {
  const now = new Date();
  return `SJH-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getTime()).slice(-4)}`;
};

const buildPdfFilename = () =>
  `SJHaulage_Order_${new Date().toISOString().split('T')[0]}.pdf`;

function buildOrderRows(orders: OrderItem[]): string {
  return orders
    .map(
      (item, i) => `
      <tr>
        <td style="text-align:center;font-size:10px;padding:10px 8px;word-break:break-word;">${i + 1}</td>
        <td style="padding:10px 8px;word-break:break-word;overflow-wrap:break-word;">
          <div style="font-weight:600;font-size:11px;color:#1b1b1f;">${escapeHtml(item.serviceName)}</div>
          <div style="font-size:9px;color:#64748B;margin-top:2px;">Qty: ${Math.max(1, item.quantity ?? 1)}</div>
        </td>
        <td style="padding:10px 8px;font-size:10px;word-break:break-word;overflow-wrap:break-word;">${escapeHtml(item.pickupLocation || 'TBC')}</td>
        <td style="padding:10px 8px;font-size:10px;word-break:break-word;overflow-wrap:break-word;">${escapeHtml(item.deliveryLocation || 'TBC')}</td>
        <td style="padding:10px 8px;font-size:10px;word-break:break-word;">${escapeHtml(item.date || 'TBC')}</td>
      </tr>`
    )
    .join('');
}

function generateHtml(orders: OrderItem[], profile: UserProfile): string {
  const now = new Date();
  const formattedDate = escapeHtml(
    now.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  );
  const reference = generateReference();
  const orderRows = buildOrderRows(orders);
  const totalItems = orders.reduce((sum, item) => sum + Math.max(1, item.quantity ?? 1), 0);
  const notesContent = orders
    .filter((o) => o.notes)
    .map((o) => `<strong>${escapeHtml(o.serviceName)}:</strong> ${escapeHtml(o.notes)}`)
    .join('<br>');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation - ${reference}</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box;}
    @page{margin:15mm;size:A4;}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#1b1b1f;background:#fff;line-height:1.5;font-size:11px;}

    .welcome-banner{background:linear-gradient(135deg,#0B1D35 0%,#1E2D42 100%);color:#fff;padding:24px;border-radius:8px;margin-bottom:20px;text-align:center;}
    .welcome-banner h1{font-size:24px;margin-bottom:4px;font-weight:700;}
    .welcome-banner .tagline{font-size:11px;color:#F97316;font-weight:600;letter-spacing:1px;text-transform:uppercase;}
    .welcome-banner .welcome-text{font-size:12px;color:#CBD5E1;margin-top:10px;line-height:1.6;}

    .header-meta-bar{display:flex;justify-content:space-between;align-items:center;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:12px 16px;margin-bottom:20px;}
    .meta-item{text-align:center;}
    .meta-label{font-size:8px;font-weight:600;color:#64748B;text-transform:uppercase;letter-spacing:0.5px;}
    .meta-value{font-size:11px;font-weight:700;color:#0B1D35;margin-top:2px;}

    .card{border:1px solid #E2E8F0;border-radius:8px;padding:16px;margin-bottom:16px;background:#FAFBFC;page-break-inside:avoid;}
    .card h2{font-size:14px;color:#0B1D35;margin-bottom:12px;font-weight:600;border-bottom:2px solid #F97316;padding-bottom:8px;}

    .order-table{width:100%;border-collapse:collapse;table-layout:fixed;}
    .order-table thead th{background:#0B1D35;color:#fff;padding:10px 8px;font-size:9px;text-transform:uppercase;letter-spacing:0.5px;font-weight:600;text-align:left;}
    .order-table thead th:first-child{border-radius:6px 0 0 0;text-align:center;}
    .order-table thead th:last-child{border-radius:0 6px 0 0;}
    .order-table tbody tr{border-bottom:1px solid #F1F5F9;}
    .order-table tbody tr:nth-child(even){background:#F8FAFC;}
    .order-table td{padding:10px 8px;font-size:10px;vertical-align:top;}

    .info-table{width:100%;border-collapse:collapse;}
    .info-table tr{border-bottom:1px solid #F1F5F9;}
    .info-table tr:last-child{border-bottom:none;}
    .info-table td{padding:8px 0;vertical-align:top;}
    .info-table td:first-child{width:35%;font-weight:600;color:#333;font-size:9px;text-transform:uppercase;letter-spacing:0.4px;}
    .info-table td:last-child{color:#1b1b1f;font-size:11px;word-break:break-word;overflow-wrap:break-word;}

    .notes{background:#FFF7ED;border-left:3px solid #F97316;padding:12px;margin-top:8px;font-size:10px;line-height:1.6;border-radius:0 6px 6px 0;}

    .thank-you{background:linear-gradient(135deg,#FFF7ED 0%,#FFEDD5 100%);border:1px solid #FDBA74;border-radius:8px;padding:20px;text-align:center;margin-bottom:16px;}
    .thank-you h2{font-size:18px;color:#0B1D35;margin-bottom:6px;border:none;padding:0;}
    .thank-you p{font-size:11px;color:#64748B;line-height:1.6;}

    .footer{padding-top:12px;border-top:1px solid #E2E8F0;text-align:center;color:#94A3B8;font-size:8px;line-height:1.6;}
    .footer strong{color:#64748B;}
  </style>
</head>
<body>
  <div class="welcome-banner">
    <div class="tagline">${escapeHtml(COMPANY_INFO.tagline)}</div>
    <h1>${escapeHtml(COMPANY_INFO.name)}</h1>
    <p class="welcome-text">Thank you for choosing SJ Haulage for your freight transport needs. Below is your order confirmation with all the details of your requested services.</p>
  </div>

  <div class="header-meta-bar">
    <div class="meta-item">
      <div class="meta-label">Reference</div>
      <div class="meta-value">${reference}</div>
    </div>
    <div class="meta-item">
      <div class="meta-label">Date</div>
      <div class="meta-value">${formattedDate}</div>
    </div>
    <div class="meta-item">
      <div class="meta-label">Services</div>
      <div class="meta-value">${totalItems} item${totalItems !== 1 ? 's' : ''}</div>
    </div>
    <div class="meta-item">
      <div class="meta-label">Status</div>
      <div class="meta-value" style="color:#F97316;">Confirmed</div>
    </div>
  </div>

  <div class="card">
    <h2>Order Summary</h2>
    <table class="order-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Service</th>
          <th>Pickup</th>
          <th>Delivery</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>${orderRows}</tbody>
    </table>
  </div>

  ${notesContent ? `<div class="card"><h2>Additional Notes</h2><div class="notes">${notesContent}</div></div>` : ''}

  <div class="card">
    <h2>Company Information</h2>
    <table class="info-table">
      <tr><td>Company</td><td>${escapeHtml(COMPANY_INFO.name)}</td></tr>
      <tr><td>Email</td><td>${escapeHtml(COMPANY_INFO.email)}</td></tr>
      <tr><td>Phone</td><td>${escapeHtml(COMPANY_INFO.phone)}</td></tr>
      <tr><td>Address</td><td>${escapeHtml(COMPANY_INFO.address).replace(/\n/g, ', ')}</td></tr>
    </table>
  </div>

  <div class="card">
    <h2>Customer Information</h2>
    <table class="info-table">
      <tr><td>Full Name</td><td>${escapeHtml(profile.name)}</td></tr>
      <tr><td>Email</td><td>${escapeHtml(profile.email)}</td></tr>
      <tr><td>Phone</td><td>${escapeHtml(profile.phone)}</td></tr>
      ${profile.company ? `<tr><td>Company</td><td>${escapeHtml(profile.company)}</td></tr>` : ''}
      ${profile.address ? `<tr><td>Address</td><td>${escapeHtml(profile.address)}</td></tr>` : ''}
    </table>
  </div>

  <div class="thank-you">
    <h2>Thank You for Your Order!</h2>
    <p>Our team will review your order and get in touch shortly to confirm the details.<br>If you have any questions, please don\u2019t hesitate to contact us.</p>
  </div>

  <div class="footer">
    <p><strong>${escapeHtml(COMPANY_INFO.name)}</strong> &bull; ${escapeHtml(COMPANY_INFO.email)} &bull; ${escapeHtml(COMPANY_INFO.phone)}</p>
    <p>This document was generated by the ${escapeHtml(COMPANY_INFO.appName)} app on ${formattedDate}.</p>
  </div>
</body>
</html>`;
}

export async function handleDownloadPdf(
  orders: OrderItem[],
  profile: UserProfile,
): Promise<boolean> {
  if (!orders.length) {
    Alert.alert(
      'Nothing to export',
      'Your order is empty. Add services before generating a PDF.',
    );
    return false;
  }

  const nameOk = profile?.name?.trim() && profile?.email?.trim();
  if (!nameOk) {
    Alert.alert(
      'Profile incomplete',
      'Please add your name and email in your profile before generating a PDF.',
    );
    return false;
  }

  try {
    const html = generateHtml(orders, profile);

    const result = await Print.printToFileAsync({
      html,
      base64: Platform.OS === 'web',
      width: 595,
      height: 842,
    });

    if (Platform.OS === 'web') {
      if (result.base64 && typeof document !== 'undefined') {
        const link = document.createElement('a');
        link.href = `data:application/pdf;base64,${result.base64}`;
        link.download = buildPdfFilename();
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        Alert.alert(
          'Could not download PDF',
          'Your browser could not prepare the file. Try another browser or use the mobile app.',
        );
        return false;
      }
    } else {
      const available = await Sharing.isAvailableAsync();
      if (available) {
        await Sharing.shareAsync(result.uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Share or Save Order Confirmation',
          UTI: 'com.adobe.pdf',
        });
      } else {
        Alert.alert(
          'PDF Generated',
          `Your PDF is ready at:\n${result.uri}`,
        );
      }
    }
    return true;
  } catch (error: unknown) {
    if (__DEV__) console.error('PDF generation error:', error);
    Alert.alert(
      'Could not create PDF',
      'Something went wrong while creating your PDF. Please try again in a moment.',
    );
    return false;
  }
}
