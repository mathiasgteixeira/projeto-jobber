import {
  Document,
  Page,
  View,
  Text,
  StyleSheet,
  Font
} from '@react-pdf/renderer'
import type { ResumeData } from '../../types/types'

Font.register({
  family: 'Helvetica',
  fonts: [{ src: 'Helvetica' }, { src: 'Helvetica-Bold', fontWeight: 'bold' }]
})

const colors = {
  black: '#111827',
  darkGray: '#374151',
  gray: '#6B7280',
  lightGray: '#9CA3AF',
  border: '#E5E7EB',
  headerBorder: '#111827',
  badgeBg: '#F3F4F6',
  white: '#FFFFFF'
}

const styles = StyleSheet.create({
  page: {
    padding: 48,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: colors.darkGray,
    backgroundColor: colors.white
  },

  header: {
    borderBottomWidth: 2,
    borderBottomColor: colors.headerBorder,
    paddingBottom: 16,
    marginBottom: 20
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 2
  },
  title: {
    fontSize: 13,
    color: colors.gray,
    marginBottom: 8
  },
  contactRow: {
    flexDirection: 'row',
    gap: 20
  },
  contactItem: {
    fontSize: 9,
    color: colors.gray
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.black,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8
  },
  section: {
    marginBottom: 16
  },

  summaryText: {
    fontSize: 10,
    lineHeight: 1.6,
    color: colors.darkGray
  },

  separator: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginVertical: 12
  },

  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  skillItem: {
    width: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5
  },
  skillBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.black,
    marginRight: 6
  },
  skillText: {
    fontSize: 10,
    color: colors.darkGray
  },

  experienceItem: {
    marginBottom: 12
  },
  experienceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 2
  },
  experienceTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.black
  },
  experienceCompanyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 1
  },
  experienceCompany: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.gray
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.badgeBg,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 3
  },
  verifiedText: {
    fontSize: 7,
    color: colors.gray
  },
  verifiedCheck: {
    fontSize: 7,
    color: colors.gray
  },
  experiencePeriod: {
    fontSize: 9,
    color: colors.lightGray,
    fontWeight: 'bold'
  },
  experienceDescription: {
    fontSize: 10,
    lineHeight: 1.5,
    color: colors.darkGray,
    marginTop: 4
  },

  footer: {
    marginTop: 24,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border
  },
  footerText: {
    fontSize: 8,
    color: colors.lightGray,
    textAlign: 'center'
  }
})

type ResumePdfDocumentProps = {
  data: ResumeData
}

export function ResumePdfDocument({ data }: ResumePdfDocumentProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.title}>{data.title}</Text>
          <View style={styles.contactRow}>
            {data.email && <Text style={styles.contactItem}>{data.email}</Text>}
            {data.phone && <Text style={styles.contactItem}>{data.phone}</Text>}
            {data.location && (
              <Text style={styles.contactItem}>{data.location}</Text>
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumo Profissional</Text>
          <Text style={styles.summaryText}>{data.summary}</Text>
        </View>

        <View style={styles.separator} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Competências</Text>
          <View style={styles.skillsGrid}>
            {data.skills.map((skill, i) => (
              <View key={i} style={styles.skillItem}>
                <View style={styles.skillBullet} />
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.separator} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experiência Profissional</Text>
          {data.experiences.map((exp, i) => (
            <View key={i} style={styles.experienceItem}>
              <View style={styles.experienceHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.experienceTitle}>{exp.title}</Text>
                  <View style={styles.experienceCompanyRow}>
                    <Text style={styles.experienceCompany}>{exp.company}</Text>
                    {exp.isJobberService && (
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                        <Text style={styles.verifiedText}>Verificado</Text>
                      </View>
                    )}
                  </View>
                </View>
                <Text style={styles.experiencePeriod}>{exp.period}</Text>
              </View>
              <Text style={styles.experienceDescription}>
                {exp.description}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Currículo gerado pela plataforma Jobber • Histórico verificado
          </Text>
        </View>
      </Page>
    </Document>
  )
}
